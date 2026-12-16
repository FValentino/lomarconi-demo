-- ===========================================================================
-- Pending migrations, applied manually in Supabase
-- ===========================================================================
-- Cómo usar: pegar TODO este archivo en el SQL Editor de Supabase y ejecutar.
-- Es idempotente (IF NOT EXISTS): se puede re-ejecutar sin romper nada.
--
-- Cuándo: ANTES de pushear/deployar el código de admin que referencia estas
-- columnas (visibilidad de secciones + alta de productos). Si el push deploya
-- automáticamente, corré esto PRIMERO.
-- ===========================================================================

BEGIN;

-- --- 1) Visibilidad de secciones en la portada (business_settings) ----------
-- Ocho columnas booleanas para que el dueño decida qué secciones se muestran.
-- Default true: las tiendas existentes conservan su comportamiento actual
-- hasta que el dueño cambie el toggle en el panel.

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_promociones" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_historia"    boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_destacados"  boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_proceso"     boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_galeria"     boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_testimonios" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_negocio"     boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_contacto"    boolean NOT NULL DEFAULT true;

-- --- 2) Idempotencia de alta de productos (products) -------------------------
-- Columna nullable + índice único parcial: un reintento (Enter repetido, doble
-- tap, retry de red) no crea productos duplicados. Solo cubre filas con
-- submission_id NO NULL; el resto de los productos no compite.

ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "submission_id" uuid;

CREATE UNIQUE INDEX IF NOT EXISTS "UQ_products_tenant_submission"
  ON "products" ("tenant_id", "submission_id")
  WHERE "submission_id" IS NOT NULL;

COMMIT;

-- --- 3) Links de un solo uso para cambiar la contrasena del panel --------------
-- Tabla de tokens de reset: guarda solo el sha256 del token crudo (nunca el
-- crudo, que viaja una unica vez por el link del CLI), un solo uso (used_at se
-- setea al consumirlo) y con vencimiento (expires_at). Escopada por tenant como
-- el resto de las tablas: cada fila pertenece a un tenant y un admin, y la
-- policy de RLS la acota al tenant activo.

BEGIN;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'store_app') THEN
    RAISE EXCEPTION 'Role store_app does not exist; apply the RLS setup first';
  END IF;

  IF to_regprocedure('public.current_tenant_id()') IS NULL THEN
    RAISE EXCEPTION 'public.current_tenant_id() does not exist; apply the RLS setup first';
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.password_reset_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES public.business_settings(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public."User"(id) ON DELETE CASCADE,
  token_hash char(64) NOT NULL,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS "UQ_password_reset_tokens_hash"
  ON public.password_reset_tokens ("token_hash");

CREATE INDEX IF NOT EXISTS "IDX_password_reset_tokens_tenant"
  ON public.password_reset_tokens ("tenant_id");

ALTER TABLE public.password_reset_tokens ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS password_reset_tokens_tenant_all ON public.password_reset_tokens;
CREATE POLICY password_reset_tokens_tenant_all ON public.password_reset_tokens
  FOR ALL TO store_app
  USING (tenant_id = public.current_tenant_id())
  WITH CHECK (tenant_id = public.current_tenant_id());

GRANT SELECT, INSERT, UPDATE
  ON TABLE public.password_reset_tokens TO store_app;

COMMIT;

-- --- 4) Invalidación de sesiones al cambiar la contraseña ("User") -------------
-- session_version arranca en 1 y sube en cada reset de contraseña. La cookie admin
-- guarda el valor vigente al loguearse y se rechaza si ya no coincide, así que un
-- cookie robado queda inutilizado en cuanto el dueño cambia la clave. Idempotente.

BEGIN;

ALTER TABLE public."User" ADD COLUMN IF NOT EXISTS "session_version" integer NOT NULL DEFAULT 1;

COMMIT;

-- --- 5) Visibilidad global de las puntuaciones de testimonios ----------------
-- Un único flag para todas las estrellas de la portada. Las puntuaciones
-- arrancan ocultas: el default es false y el dueño las habilita desde el panel
-- de administración. Mostrarlas no borra los valores guardados; "Sin puntuación"
-- sigue significando que ese testimonio concreto no tiene estrellas.

BEGIN;

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_puntuaciones" boolean NOT NULL DEFAULT false;

COMMIT;

-- --- 6) Estilo con fotos para los testimonios -------------------------------
-- Un único flag global para la presentación de los testimonios en la portada.
-- Default false: se mantiene el estilo simple actual hasta que el dueño active
-- "Estilo con fotos" en el panel. Cambiarlo no modifica las fotos ni las
-- puntuaciones guardadas. Aplicar ANTES del deploy (synchronize desactivado).

BEGIN;

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "testimonios_con_fotos" boolean NOT NULL DEFAULT false;

COMMIT;

-- --- 7) Configuracion de diseno por tienda (business_settings.design_config) --
-- jsonb para que cada tienda guarde su identidad visual (brand/theme/layout).
-- Default '{}': las tiendas existentes no cambian de aspecto; el resolver de
-- diseno completa defaults neutrales. Aplicar ANTES del deploy (synchronize off).

BEGIN;

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "design_config" jsonb NOT NULL DEFAULT '{}'::jsonb;

COMMIT;

-- ===========================================================================
-- Verificación (correr aparte, después del bloque anterior)
-- ===========================================================================
-- 1) Debe devolver 8 filas
--
--   SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'business_settings'
--     AND column_name IN ('show_promociones','show_historia','show_destacados','show_proceso',
--                         'show_galeria','show_testimonios','show_negocio','show_contacto');
--
-- 2) Debe devolver 1 fila
--
--   SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'products' AND column_name = 'submission_id';
--
-- 3) Debe devolver 1 fila
--
--   SELECT indexname FROM pg_indexes
--   WHERE tablename = 'products' AND indexname = 'UQ_products_tenant_submission';
--
-- 4) Tabla de reset de contrasena: debe devolver 1 fila (indices), 't' (RLS) y 1 fila (policy)
--
--   SELECT indexname FROM pg_indexes
--   WHERE tablename = 'password_reset_tokens'
--     AND indexname IN ('UQ_password_reset_tokens_hash', 'IDX_password_reset_tokens_tenant');
--
--   SELECT relrowsecurity FROM pg_class WHERE relname = 'password_reset_tokens';
--
--   SELECT policyname FROM pg_policies WHERE tablename = 'password_reset_tokens';
--
-- 5) Debe devolver 1 fila
--
--   SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'business_settings' AND column_name = 'show_puntuaciones';
--
-- 6) Debe devolver 1 fila
--
--   SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'business_settings' AND column_name = 'testimonios_con_fotos';
--
-- 7) Debe devolver 1 fila
--
--   SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'business_settings' AND column_name = 'design_config';
-- ===========================================================================