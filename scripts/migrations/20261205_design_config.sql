-- Configuracion de diseno por tienda (business_settings.design_config).
--
-- IMPORTANTE: aplicar ANTES del deploy del codigo que referencia la columna
-- (synchronize esta desactivado). Hasta que corra, el SELECT de business_settings
-- falla porque la entidad ya mapea design_config.
--
-- Default '{}': las tiendas existentes no cambian de aspecto. El resolver de diseno
-- (src/lib/store-design.ts) completa defaults neutrales a partir de ese objeto; la
-- identidad visual real de cada tienda se carga desde el panel en fases posteriores.
--
-- jsonb libre a proposito: la forma (brand/theme/layout) se valida del lado de la
-- aplicacion, no con columnas fijas. No depende de otras migraciones.

BEGIN;

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "design_config" jsonb NOT NULL DEFAULT '{}'::jsonb;

COMMIT;

-- Verificacion (fuera de la transaccion): debe devolver 1 fila.
--   SELECT column_name, data_type, column_default
--   FROM information_schema.columns
--   WHERE table_name = 'business_settings' AND column_name = 'design_config';
