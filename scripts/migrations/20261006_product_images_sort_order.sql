-- Orden determinista de imagenes de producto.
--
-- Aplicar UNA vez en el Supabase SQL Editor. No depende de otras migraciones:
-- agrega una columna de orden y rellena valores estables por producto.
--
-- Por que el relleno es "estable" y no "correcto": product_images no tiene
-- created_at y su id es gen_random_uuid(), asi que el orden historico de
-- insercion es irrecuperable. La unica senal que queda es la representativa
-- (debe quedar primera para que el hero del catalogo y el mapper no dependan
-- de filas desordenadas); los empates se rompen con el uuid, que nunca cambia.
-- El resultado es deterministico, aunque no sea el orden en que se cargaron.

BEGIN;

ALTER TABLE "product_images" ADD COLUMN IF NOT EXISTS "sort_order" integer NOT NULL DEFAULT 0;

-- Relleno estable por producto: representativa primero, empates por id.
-- row_number() dentro de cada product_id entrega 0..n-1 por producto, y los
-- INSERTs posteriores anexan desde max(sort_order) + 1.
WITH ranked_images AS (
  SELECT
    id,
    row_number() OVER (
      PARTITION BY product_id
      ORDER BY (is_representative IS TRUE) DESC, id ASC
    ) - 1 AS new_sort_order
  FROM "product_images"
)
UPDATE "product_images" p
SET sort_order = r.new_sort_order
FROM ranked_images r
WHERE p.id = r.id;

COMMIT;

-- ---------------------------------------------------------------------------
-- 1. Verificacion (NO parte de la transaccion)
--
-- Devuelve 0 filas. Si devuelve alguna, hay dos imagenes del mismo producto
-- con el mismo sort_order y el orden no es determinista.
-- ---------------------------------------------------------------------------
--   SELECT product_id, count(*) AS repetidos
--   FROM (
--     SELECT product_id, sort_order,
--            row_number() OVER (PARTITION BY product_id, sort_order) AS dup
--     FROM product_images
--   ) d
--   WHERE dup > 1
--   GROUP BY product_id
--   HAVING count(*) > 0;