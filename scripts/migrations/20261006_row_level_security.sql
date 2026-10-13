-- Row Level Security para aislamiento multi-tenant a nivel de base de datos.
--
-- Aplicar UNA vez en el Supabase SQL Editor, DESPUES de 20261005_tenant_isolation.sql.
-- Requiere que el rol de la aplicacion exista y que la app conecte con el.
--
-- Que hace: convierte el WHERE tenant_id del codigo en una garantia de la base.
-- Si una query olvida el filtro, Postgres devuelve cero filas en vez de datos de
-- otra tienda. El error pasa de ser de aplicacion a ser de infraestructura.
--
-- Que NO hace y por que:
-- - No usa FORCE ROW LEVEL SECURITY. El owner (postgres) debe poder seguir
--   saltandose el RLS para correr migraciones y admin:create. La proteccion la
--   da el rol de la aplicacion, que no es owner ni tiene BYPASSRLS.
-- - No pone RLS en migrations: solo la usa el runner.
--
-- business_settings SI tiene RLS, distinto de una version anterior:
-- - SELECT USING (true): resolveByHost consulta por dominio ANTES de saber el
--   tenant, asi que la lectura tiene que estar abierta.
-- - UPDATE restringido a la fila propia (id = current_tenant_id()): la app solo
--   actualiza la configuracion de la tienda logueada.
-- - Sin policy de INSERT ni DELETE y sin GRANT de esos privilegios: el alta de
--   tenants sigue siendo owner-run.
--
-- La contrasena del rol NO esta en este archivo. Se setea aparte con ALTER ROLE,
-- al final de este script (bloque comentado).
--
-- ORDEN DE ROLLOUT (no invertir):
--   1. Aplicar este SQL con la app todavia conectando como postgres (cero cambio
--      de comportamiento; anon pierde acceso de inmediato).
--   2. Refactor withTenant() en la app (transaccion + set_config LOCAL).
--   3. Recien ahi cambiar DATABASE_URL a abrazo_app. Poner el rol nuevo ANTES de
--      sus GRANTs deja la app sin permisos; cambiarlo sin el paso 2 deja TODAS
--      las queries en cero filas.

BEGIN;

-- ---------------------------------------------------------------------------
-- 0. Preflight
-- ---------------------------------------------------------------------------
DO $$
DECLARE
  ready integer;
BEGIN
  SELECT count(*) INTO ready
  FROM information_schema.columns
  WHERE table_schema = current_schema()
    AND column_name = 'tenant_id'
    AND is_nullable = 'NO'
    AND table_name IN ('categories', 'products', 'product_images', 'promotions', 'User');

  IF ready <> 5 THEN
    RAISE EXCEPTION
      'Falta la migracion de aislamiento: % de 5 tablas con tenant_id NOT NULL. Aplicá 20261005_tenant_isolation.sql primero.', ready;
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 1. Rol de la aplicacion
--
-- NOSUPERUSER / NOBYPASSRLS explicitos: son el default de un rol nuevo, pero
-- dejarlo escrito evita que alguien los assuma por costumbre. Este rol es la
-- unica defensa real del RLS, asi que su configuracion no debe ser implicita.
--
-- Sin PASSWORD a proposito: el archivo vive en el repo y el repo puede ser
-- publico. La contrasena se setea en el bloque final fuera de la transaccion.
-- ---------------------------------------------------------------------------
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'abrazo_app') THEN
    CREATE ROLE abrazo_app LOGIN
      NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS;
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- 2. Helper
--
-- current_setting con missing_ok devuelve NULL si no esta seteada, y el
-- nullif evita el cast fallido si llega vacia. Comparar contra NULL da NULL,
-- que no es true: la fila se filtra. Es decir, sin tenant seteado se ve
-- CERO filas. Falla cerrado, que es lo unico aceptable en seguridad.
--
-- STABLE y no VOLATILE: current_setting dentro de una transaccion es estable.
-- search_path fijo: la funcion no depende del search_path del que la invoca.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.current_tenant_id() RETURNS uuid
LANGUAGE sql STABLE
SET search_path = pg_catalog
AS $$
  SELECT nullif(current_setting('app.current_tenant', true), '')::uuid
$$;

GRANT USAGE ON SCHEMA public TO abrazo_app;
GRANT EXECUTE ON FUNCTION public.current_tenant_id() TO abrazo_app;
GRANT CONNECT ON DATABASE postgres TO abrazo_app;

-- ---------------------------------------------------------------------------
-- 3. Permisos
--
-- Sin permiso sobre migrations: solo el runner la toca.
-- business_settings queda solo con SELECT y UPDATE: INSERT y DELETE de tenants
-- es owner-run, y la policy de UPDATE de la seccion 6 acota el UPDATE a la fila
-- propia aunque el privilegio sea sobre la tabla entera.
-- ---------------------------------------------------------------------------
GRANT SELECT, INSERT, UPDATE, DELETE ON
  categories, products, product_images, promotions, promotion_products, "User"
  TO abrazo_app;

GRANT SELECT, UPDATE ON business_settings TO abrazo_app;

-- El INSERT del repo usa literales del enum; sin USAGE en el tipo falla en el
-- flip del DSN. Barato prevenirlo ahora.
GRANT USAGE ON TYPE public."User_role_enum" TO abrazo_app;

-- ---------------------------------------------------------------------------
-- 4. Policies por tabla con tenant_id
--
-- Cuatro por tabla y no una sola, porque cada comando necesita su predicado:
-- USING controla que filas se leen o borran, WITH CHECK controla que filas se
-- pueden escribir. Sin WITH CHECK un INSERT podria meter filas de otro tenant.
--
-- Los cuatro DROP antes de crear: si el script se corre dos veces, el segundo
-- CREATE abortaria la transaccion entera.
-- ---------------------------------------------------------------------------
DO $$
DECLARE
  t text;
  tables text[] := ARRAY['categories', 'products', 'product_images', 'promotions', 'User'];
  cmds text[] := ARRAY['select', 'insert', 'update', 'delete'];
  c text;
BEGIN
  FOREACH t IN ARRAY tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);

    FOREACH c IN ARRAY cmds LOOP
      EXECUTE format('DROP POLICY IF EXISTS %I ON %I', t || '_tenant_' || c, t);
    END LOOP;

    EXECUTE format(
      'CREATE POLICY %I ON %I FOR SELECT USING (tenant_id = public.current_tenant_id())',
      t || '_tenant_select', t);
    EXECUTE format(
      'CREATE POLICY %I ON %I FOR INSERT WITH CHECK (tenant_id = public.current_tenant_id())',
      t || '_tenant_insert', t);
    EXECUTE format(
      'CREATE POLICY %I ON %I FOR UPDATE USING (tenant_id = public.current_tenant_id()) WITH CHECK (tenant_id = public.current_tenant_id())',
      t || '_tenant_update', t);
    EXECUTE format(
      'CREATE POLICY %I ON %I FOR DELETE USING (tenant_id = public.current_tenant_id())',
      t || '_tenant_delete', t);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 5. promotion_products
--
-- Tabla puente, sin tenant_id propio. La policy no puede mirar su propia
-- columna, asi que verifica que el promotion Y el product pertenezcan al
-- tenant actual. Los dos lados en USING y tambien en WITH CHECK: sin WITH CHECK
-- propio, Postgres reutiliza el USING, y un UPDATE que solo verificara el lado
-- del promotion dejaria mover el product_id a un producto ajeno.
-- ---------------------------------------------------------------------------
ALTER TABLE promotion_products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS promotion_products_tenant_select ON promotion_products;
CREATE POLICY promotion_products_tenant_select ON promotion_products
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM promotions p
            WHERE p.id = promotion_id
              AND p.tenant_id = public.current_tenant_id())
    AND EXISTS (SELECT 1 FROM products pr
                WHERE pr.id = product_id
                  AND pr.tenant_id = public.current_tenant_id())
  );

DROP POLICY IF EXISTS promotion_products_tenant_insert ON promotion_products;
CREATE POLICY promotion_products_tenant_insert ON promotion_products
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM promotions p
            WHERE p.id = promotion_id
              AND p.tenant_id = public.current_tenant_id())
    AND EXISTS (SELECT 1 FROM products pr
                WHERE pr.id = product_id
                  AND pr.tenant_id = public.current_tenant_id())
  );

DROP POLICY IF EXISTS promotion_products_tenant_update ON promotion_products;
CREATE POLICY promotion_products_tenant_update ON promotion_products
  FOR UPDATE
  USING (
    EXISTS (SELECT 1 FROM promotions p
            WHERE p.id = promotion_id
              AND p.tenant_id = public.current_tenant_id())
    AND EXISTS (SELECT 1 FROM products pr
                WHERE pr.id = product_id
                  AND pr.tenant_id = public.current_tenant_id())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM promotions p
            WHERE p.id = promotion_id
              AND p.tenant_id = public.current_tenant_id())
    AND EXISTS (SELECT 1 FROM products pr
                WHERE pr.id = product_id
                  AND pr.tenant_id = public.current_tenant_id())
  );

DROP POLICY IF EXISTS promotion_products_tenant_delete ON promotion_products;
CREATE POLICY promotion_products_tenant_delete ON promotion_products
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM promotions p
            WHERE p.id = promotion_id
              AND p.tenant_id = public.current_tenant_id())
    AND EXISTS (SELECT 1 FROM products pr
                WHERE pr.id = product_id
                  AND pr.tenant_id = public.current_tenant_id())
  );

-- ---------------------------------------------------------------------------
-- 6. business_settings
--
-- La tabla de bootstrap: mapea host -> tenant y se consulta ANTES de conocer el
-- tenant, por eso el SELECT esta abierto. Pero es tambien la tabla mas
-- peligrosa si se escribe desde la app: su id ES el id del tenant, asi que un
-- UPDATE a ciegas secuestra el dominio de otra tienda. Por eso la policy de
-- UPDATE acota a la fila propia, y INSERT/DELETE no existen (ni privilegio ni
-- policy).
-- ---------------------------------------------------------------------------
ALTER TABLE business_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS business_settings_read ON business_settings;
CREATE POLICY business_settings_read ON business_settings
  FOR SELECT USING (true);

DROP POLICY IF EXISTS business_settings_update ON business_settings;
CREATE POLICY business_settings_update ON business_settings
  FOR UPDATE
  USING (id = public.current_tenant_id())
  WITH CHECK (id = public.current_tenant_id());

-- ---------------------------------------------------------------------------
-- 7. anon, authenticated y service_role
--
-- Tenian CRUD completo sobre las 8 tablas con RLS apagado. Con esto, el anon
-- key (publico por diseno) pierde cualquier acceso a los datos por PostgREST.
-- El storefront no usa el cliente de Supabase: todo pasa por la conexion
-- directa desde el server.
--
-- ALTER DEFAULT PRIVILEGES es la parte que no puede faltar: los REVOKE de
-- abajo son un snapshot de las tablas de HOY. Sin esto, la tabla que se cree
-- en seis meses vuelve a nacer con CRUD anonimo y sin policies.
-- ---------------------------------------------------------------------------
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated, service_role;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE SELECT, INSERT, UPDATE, DELETE ON TABLES FROM anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE EXECUTE ON FUNCTIONS FROM anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE USAGE, SELECT ON SEQUENCES FROM anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO abrazo_app;

COMMIT;

-- ---------------------------------------------------------------------------
-- 8. Contrasena del rol (fuera de la transaccion, NO commitear el valor)
--
-- Generar una fuente y distinta de DATABASE_URL, y correr esto en el SQL
-- Editor. El valor no se escribe en el repo.
-- ---------------------------------------------------------------------------
-- ALTER ROLE abrazo_app PASSWORD '<contrasena-generada>';

-- ---------------------------------------------------------------------------
-- 9. Verificacion (correr despues del paso 8, como el rol de la aplicacion)
--
-- Esperado en cada caso: 0 filas / sin error. Si algo devuelve filas, el RLS
-- NO esta protegiendo.
-- ---------------------------------------------------------------------------
--   -- a) filas ajenas invisibles con tenant seteado
--   BEGIN;
--   SELECT set_config('app.current_tenant', '<uuid-de-la-tienda-A>', true);
--   SELECT count(*) FROM products WHERE tenant_id <> '<uuid-de-la-tienda-A>';
--   COMMIT;
--
--   -- b) falla cerrado: sin tenant seteado, cero filas
--   BEGIN;
--   SELECT count(*) FROM products;
--   COMMIT;
--
--   -- c) no se puede escribir una fila de otro tenant (espera error 42501)
--   BEGIN;
--   SELECT set_config('app.current_tenant', '<uuid-de-la-tienda-A>', true);
--   INSERT INTO business_settings (domain) VALUES ('dominio-ajeno.com');
--   COMMIT;
--
--   -- d) anon no toca nada por PostgREST
--   -- curl "$SUPABASE_URL/rest/v1/products?select=id" -H "apikey: $ANON_KEY"
--   -- espera: 401/permission denied, nunca 200 con filas
--
-- Verificar ademas que los default privileges quedaron en el rol correcto:
--   SELECT * FROM pg_default_acl WHERE defaclnamespace = 'public'::regnamespace;
-- Si aparecen filas de supabase_admin con grants a anon, repetir el bloque 7
-- con FOR ROLE supabase_admin.
