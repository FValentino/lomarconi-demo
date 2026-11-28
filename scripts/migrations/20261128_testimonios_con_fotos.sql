-- Estilo con fotos para los testimonios de la portada.
--
-- IMPORTANTE: aplicar ANTES del deploy del código que referencia la columna
-- (synchronize está desactivado). El default es false: la tienda sigue mostrando
-- el estilo simple hasta que el dueño activa "Estilo con fotos" en el panel.
-- Activar el estilo no modifica las fotos ni las puntuaciones guardadas.
--
-- No depende de otras migraciones.

BEGIN;

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "testimonios_con_fotos" boolean NOT NULL DEFAULT false;

COMMIT;

-- Verificación (fuera de la transacción): debe devolver 1 fila.
--   SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'business_settings' AND column_name = 'testimonios_con_fotos';
