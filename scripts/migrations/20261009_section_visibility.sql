-- Visibilidad por seccion de la tienda (portada).
--
-- IMPORTANTE: esta migracion se debe aplicar ANTES del deploy del cambio
-- (una vez, en el Supabase SQL Editor). synchronize esta desactivado, asi que
-- hasta que corra:
--     * /admin/configuracion falla al guardar (las columnas show_* todavia no
--       existen en la tabla).
--     * la tienda pierde el nombre, el WhatsApp, los horarios y la direccion
--       configurados: getPublicBusinessInfo cae al fallback hardcodeado (que
--       muestra TODAS las secciones).
--
-- No depende de otras migraciones: agrega ocho columnas booleanas para que el
-- dueno decida explicitamente si cada seccion de la portada se muestra en la
-- tienda.
--
-- El default es true para que las tiendas existentes conserven el
-- comportamiento actual hasta que el dueno cambie el toggle en el panel.

BEGIN;

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_promociones" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_historia" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_destacados" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_proceso" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_galeria" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_testimonios" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_negocio" boolean NOT NULL DEFAULT true;
ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_contacto" boolean NOT NULL DEFAULT true;

COMMIT;

-- ---------------------------------------------------------------------------
-- 1. Verificacion (NO parte de la transaccion)
--
-- Presencia de las columnas nuevas. Debe devolver 8 filas: si falta alguna,
-- el SELECT normal sobre business_settings falla (no hay a que columnas
-- referirse), por eso no alcanza con chequear NULLs en las filas.
-- ---------------------------------------------------------------------------
--   SELECT column_name
--   FROM information_schema.columns
--   WHERE table_name = 'business_settings'
--     AND column_name IN (
--       'show_promociones', 'show_historia', 'show_destacados', 'show_proceso',
--       'show_galeria', 'show_testimonios', 'show_negocio', 'show_contacto'
--     )
--   ORDER BY column_name;
