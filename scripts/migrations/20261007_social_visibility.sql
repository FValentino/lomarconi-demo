-- Visibilidad de redes sociales en la tienda.
--
-- IMPORTANTE: esta migracion se debe aplicar ANTES del deploy del cambio
-- (una vez, en el Supabase SQL Editor). synchronize esta desactivado, asi que
-- hasta que corra:
--     * /admin/configuracion falla al guardar (las columnas show_instagram /
--       show_facebook todavia no existen en la tabla).
--     * la tienda pierde el nombre, el WhatsApp, los horarios y la direccion
--       configurados: getPublicBusinessInfo cae al fallback hardcodeado.
--
-- No depende de otras migraciones: agrega dos columnas booleanas para que el
-- dueno decida explicitamente si Instagram y Facebook se muestran en la tienda.
--
-- El default es true para que las tiendas existentes conserven el
-- comportamiento actual hasta que el dueno cambie el toggle en el panel.

BEGIN;

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_instagram" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_facebook" boolean NOT NULL DEFAULT true;

COMMIT;

-- ---------------------------------------------------------------------------
-- 1. Verificacion (NO parte de la transaccion)
--
-- Presencia de las columnas nuevas. Debe devolver 2 filas: si falta alguna,
-- el SELECT normal sobre business_settings falla (no hay a que columnas
-- referirse), por eso no alcanza con chequear NULLs en las filas.
-- ---------------------------------------------------------------------------
--   SELECT column_name
--   FROM information_schema.columns
--   WHERE table_name = 'business_settings'
--     AND column_name IN ('show_instagram', 'show_facebook')
--   ORDER BY column_name;