-- Apply once in the Supabase SQL Editor after the existing storefront schema.
-- Legacy rows are assigned automatically only when exactly one store exists.
BEGIN;

DO $$
DECLARE
  store_count integer;
  legacy_tenant_id uuid;
  has_unassigned_rows boolean;
BEGIN
  SELECT count(*) INTO store_count FROM "business_settings";
  IF store_count = 0 THEN
    RAISE EXCEPTION 'Create at least one business_settings row before applying tenant isolation';
  END IF;

  SELECT "id" INTO legacy_tenant_id
  FROM "business_settings"
  ORDER BY "updated_at", "id"
  LIMIT 1;

  SELECT EXISTS (
    SELECT 1 FROM "categories" WHERE "tenant_id" IS NULL
    UNION ALL SELECT 1 FROM "products" WHERE "tenant_id" IS NULL
    UNION ALL SELECT 1 FROM "product_images" WHERE "tenant_id" IS NULL
    UNION ALL SELECT 1 FROM "promotions" WHERE "tenant_id" IS NULL
    UNION ALL SELECT 1 FROM "User" WHERE "tenant_id" IS NULL
  ) INTO has_unassigned_rows;

  IF has_unassigned_rows AND store_count <> 1 THEN
    RAISE EXCEPTION 'Rows without tenant_id exist while multiple stores are registered; assign each row manually, then retry';
  END IF;

  IF has_unassigned_rows THEN
    UPDATE "categories" SET "tenant_id" = legacy_tenant_id WHERE "tenant_id" IS NULL;
    UPDATE "products" SET "tenant_id" = legacy_tenant_id WHERE "tenant_id" IS NULL;
    UPDATE "product_images" SET "tenant_id" = legacy_tenant_id WHERE "tenant_id" IS NULL;
    UPDATE "promotions" SET "tenant_id" = legacy_tenant_id WHERE "tenant_id" IS NULL;
    UPDATE "User" SET "tenant_id" = legacy_tenant_id WHERE "tenant_id" IS NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM "products" p
    JOIN "categories" c ON c."id" = p."category_id"
    WHERE p."tenant_id" IS DISTINCT FROM c."tenant_id"
  ) THEN
    RAISE EXCEPTION 'A product references a category owned by another tenant';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "product_images" i
    JOIN "products" p ON p."id" = i."product_id"
    WHERE i."tenant_id" IS DISTINCT FROM p."tenant_id"
  ) THEN
    RAISE EXCEPTION 'A product image references a product owned by another tenant';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "promotions" pr
    JOIN "categories" c ON c."id" = pr."category_id"
    WHERE pr."tenant_id" IS DISTINCT FROM c."tenant_id"
  ) THEN
    RAISE EXCEPTION 'A promotion references a category owned by another tenant';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM "promotion_products" pp
    JOIN "promotions" pr ON pr."id" = pp."promotion_id"
    JOIN "products" p ON p."id" = pp."product_id"
    WHERE pr."tenant_id" IS DISTINCT FROM p."tenant_id"
  ) THEN
    RAISE EXCEPTION 'A promotion is associated with a product owned by another tenant';
  END IF;
END $$;

ALTER TABLE "categories" DROP CONSTRAINT IF EXISTS "categories_slug_key";
ALTER TABLE "products" DROP CONSTRAINT IF EXISTS "products_slug_key";
ALTER TABLE "User" DROP CONSTRAINT IF EXISTS "User_email_key";

ALTER TABLE "categories" ALTER COLUMN "tenant_id" SET NOT NULL;
ALTER TABLE "products" ALTER COLUMN "tenant_id" SET NOT NULL;
ALTER TABLE "product_images" ALTER COLUMN "tenant_id" SET NOT NULL;
ALTER TABLE "promotions" ALTER COLUMN "tenant_id" SET NOT NULL;
ALTER TABLE "User" ALTER COLUMN "tenant_id" SET NOT NULL;

ALTER TABLE "categories"
  ADD CONSTRAINT "UQ_categories_tenant_slug" UNIQUE ("tenant_id", "slug"),
  ADD CONSTRAINT "UQ_categories_id_tenant" UNIQUE ("id", "tenant_id"),
  ADD CONSTRAINT "FK_categories_tenant" FOREIGN KEY ("tenant_id") REFERENCES "business_settings"("id") ON DELETE CASCADE;

ALTER TABLE "products"
  ADD CONSTRAINT "UQ_products_tenant_slug" UNIQUE ("tenant_id", "slug"),
  ADD CONSTRAINT "UQ_products_id_tenant" UNIQUE ("id", "tenant_id"),
  ADD CONSTRAINT "FK_products_tenant" FOREIGN KEY ("tenant_id") REFERENCES "business_settings"("id") ON DELETE CASCADE;

ALTER TABLE "product_images"
  ADD CONSTRAINT "FK_product_images_tenant" FOREIGN KEY ("tenant_id") REFERENCES "business_settings"("id") ON DELETE CASCADE;

ALTER TABLE "User"
  ADD CONSTRAINT "UQ_User_tenant_email" UNIQUE ("tenant_id", "email"),
  ADD CONSTRAINT "FK_User_tenant" FOREIGN KEY ("tenant_id") REFERENCES "business_settings"("id") ON DELETE CASCADE;

ALTER TABLE "promotions"
  ADD CONSTRAINT "UQ_promotions_id_tenant" UNIQUE ("id", "tenant_id"),
  ADD CONSTRAINT "FK_promotions_tenant" FOREIGN KEY ("tenant_id") REFERENCES "business_settings"("id") ON DELETE CASCADE;

ALTER TABLE "products" DROP CONSTRAINT IF EXISTS "FK_products_category";
ALTER TABLE "products"
  ADD CONSTRAINT "FK_products_category_tenant"
  FOREIGN KEY ("category_id", "tenant_id")
  REFERENCES "categories"("id", "tenant_id") ON DELETE CASCADE;

ALTER TABLE "product_images" DROP CONSTRAINT IF EXISTS "FK_product_images_product";
ALTER TABLE "product_images"
  ADD CONSTRAINT "FK_product_images_product_tenant"
  FOREIGN KEY ("product_id", "tenant_id")
  REFERENCES "products"("id", "tenant_id") ON DELETE CASCADE;

ALTER TABLE "promotions" DROP CONSTRAINT IF EXISTS "FK_promotions_category";
ALTER TABLE "promotions"
  ADD CONSTRAINT "FK_promotions_category_tenant"
  FOREIGN KEY ("category_id", "tenant_id")
  REFERENCES "categories"("id", "tenant_id") ON DELETE SET NULL ("category_id");

CREATE INDEX "IDX_categories_tenant_id" ON "categories" ("tenant_id");
CREATE INDEX "IDX_products_tenant_id" ON "products" ("tenant_id");
CREATE INDEX "IDX_product_images_tenant_product" ON "product_images" ("tenant_id", "product_id");
CREATE INDEX "IDX_promotions_tenant_id" ON "promotions" ("tenant_id");
CREATE INDEX "IDX_User_tenant_id" ON "User" ("tenant_id");

CREATE OR REPLACE FUNCTION "validate_promotion_product_tenant_isolation"()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  promotion_tenant_id uuid;
  product_tenant_id uuid;
BEGIN
  SELECT "tenant_id" INTO promotion_tenant_id
  FROM "promotions" WHERE "id" = NEW."promotion_id";
  SELECT "tenant_id" INTO product_tenant_id
  FROM "products" WHERE "id" = NEW."product_id";

  IF promotion_tenant_id IS NULL OR product_tenant_id IS NULL
     OR promotion_tenant_id IS DISTINCT FROM product_tenant_id THEN
    RAISE EXCEPTION 'Promotion and product must belong to the same tenant';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER "TR_promotion_products_tenant_isolation"
BEFORE INSERT OR UPDATE ON "promotion_products"
FOR EACH ROW EXECUTE FUNCTION "validate_promotion_product_tenant_isolation"();

COMMIT;