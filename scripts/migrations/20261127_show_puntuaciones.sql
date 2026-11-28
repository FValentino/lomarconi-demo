-- Visibilidad global de las puntuaciones de los testimonios (portada).
--
-- IMPORTANTE: aplicar ANTES del deploy del código que referencia la columna
-- (synchronize está desactivado). Las puntuaciones arrancan ocultas: el default
-- es false y el dueño las habilita desde el panel de administración. Mostrar u
-- ocultar las estrellas no modifica los valores de puntuación guardados.
--
-- Nota: este default no altera filas ya creadas con DEFAULT true. En ese caso,
-- ejecutar a mano: UPDATE business_settings SET show_puntuaciones = false;
--
-- No depende de otras migraciones.

BEGIN;

ALTER TABLE "business_settings" ADD COLUMN IF NOT EXISTS "show_puntuaciones" boolean NOT NULL DEFAULT false;

COMMIT;

-- Verificación (fuera de la transacción): debe devolver 1 fila.
--   SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'business_settings' AND column_name = 'show_puntuaciones';
