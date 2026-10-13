-- Idempotencia server-side para la creacion de productos.
--
-- IMPORTANTE: esta migracion se debe aplicar ANTES del deploy del cambio
-- (una vez, en el Supabase SQL Editor). synchronize esta desactivado, asi que
-- hasta que corra:
--     * crear un producto desde el panel falla: el INSERT del producto menciona
--       la columna submission_id, que todavia no existe en la tabla products.
--     * la tienda sigue funcionando: la columna es nullable y nada la lee salvo
--       el chequeo de replay del alta.
--
-- No depende de otras migraciones: agrega una columna nullable y un indice unico
-- parcial para que un reintento (Enter repetido, doble tap antes de hidratar o
-- retry de red) no cree productos duplicados. La clave la genera el formulario
-- de alta y viaja como campo oculto; el indice parcial solo cubre las filas que
-- la traen, asi que el resto de los productos (submission_id NULL) no compite.

BEGIN;

ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "submission_id" uuid;

CREATE UNIQUE INDEX IF NOT EXISTS "UQ_products_tenant_submission"
  ON "products" ("tenant_id", "submission_id")
  WHERE "submission_id" IS NOT NULL;

COMMIT;

-- ---------------------------------------------------------------------------
-- 1. Verificacion (NO parte de la transaccion)
--
-- Presencia de la columna y del indice parcial. Debe devolver 1 fila para la
-- columna y 1 para el indice; si falta el indice, el replay queda solo en el
-- chequeo previo y una carrera podria crear duplicados.
-- ---------------------------------------------------------------------------
--   SELECT column_name
--   FROM information_schema.columns
--   WHERE table_name = 'products' AND column_name = 'submission_id';
--
--   SELECT indexname
--   FROM pg_indexes
--   WHERE tablename = 'products' AND indexname = 'UQ_products_tenant_submission';
