-- Links de un solo uso para cambiar la contrasena del panel admin.
--
-- IMPORTANTE: esta migracion se debe aplicar ANTES del deploy del cambio
-- (una vez, en el Supabase SQL Editor). synchronize esta desactivado, asi que
-- hasta que corra:
--     * /admin/cambiar-contrasena falla al consumir el link: el flujo de reset
--       escribe en password_reset_tokens, que todavia no existe.
--     * el resto del panel sigue funcionando: nada lee esta tabla salvo el
--       flujo de reset, que se activa solo cuando el dev genera un link.
--
-- No depende de otras migraciones: pide unicamente que existan el rol
-- abrazo_app y la funcion current_tenant_id() (20261006_row_level_security.sql),
-- igual que las otras migraciones de tablas con RLS.
--
-- Seguridad: la tabla guarda SOLO el sha256 del token crudo (token_hash), que
-- viaja una unica vez por el link que imprime el CLI y nunca persiste. El link
-- es de un solo uso (used_at se setea al consumirlo; los links previos sin usar
-- se invalidan al generar uno nuevo) y expira (expires_at). Cada fila pertenece
-- al tenant (tenant_id) y al admin (user_id), y la policy de RLS la acota al
-- tenant activo igual que el resto de las tablas.

BEGIN;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'abrazo_app') THEN
    RAISE EXCEPTION 'Role abrazo_app does not exist; apply the RLS setup first';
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
  FOR ALL TO abrazo_app
  USING (tenant_id = public.current_tenant_id())
  WITH CHECK (tenant_id = public.current_tenant_id());

GRANT SELECT, INSERT, UPDATE
  ON TABLE public.password_reset_tokens TO abrazo_app;

-- Invalidacion de sesiones al cambiar la contrasena:
-- session_version arranca en 1 y sube en cada reset de contrasena. La cookie de
-- sesion admin guarda el valor vigente al loguearse y se rechaza si ya no coincide,
-- asi que un cookie robado muere en cuanto el dueno cambia la clave. Idempotente.
ALTER TABLE public."User" ADD COLUMN IF NOT EXISTS "session_version" integer NOT NULL DEFAULT 1;

COMMIT;

-- ---------------------------------------------------------------------------
-- 1. Verificacion (NO parte de la transaccion)
--
-- a) La tabla existe. Debe devolver 1 fila:
--   SELECT to_regclass('public.password_reset_tokens');
--
-- b) Indices creados. Debe devolver 2 filas:
--   SELECT indexname FROM pg_indexes
--   WHERE tablename = 'password_reset_tokens'
--     AND indexname IN ('UQ_password_reset_tokens_hash', 'IDX_password_reset_tokens_tenant');
--
-- c) RLS activo. Debe devolver 't':
--   SELECT relrowsecurity FROM pg_class WHERE relname = 'password_reset_tokens';
--
-- d) Policy creada. Debe devolver 1 fila:
--   SELECT policyname FROM pg_policies
--   WHERE tablename = 'password_reset_tokens';
-- ---------------------------------------------------------------------------