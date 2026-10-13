-- ===========================================================================
-- Abrazo de Oso — migrations pendientes, aplicadas a mano en Supabase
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
-- ===========================================================================