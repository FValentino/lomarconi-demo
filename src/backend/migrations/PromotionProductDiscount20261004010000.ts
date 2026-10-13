import type { MigrationInterface, QueryRunner } from "typeorm";

export class PromotionProductDiscount20261004010000 implements MigrationInterface {
  name = "PromotionProductDiscount20261004010000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "promotions" ADD COLUMN "discount_percent" numeric(5,2) NOT NULL DEFAULT 0`);
    await queryRunner.query(`
      CREATE TABLE "promotion_products" (
        "promotion_id" integer NOT NULL,
        "product_id" integer NOT NULL,
        CONSTRAINT "PK_promotion_products" PRIMARY KEY ("promotion_id", "product_id"),
        CONSTRAINT "FK_promotion_products_promotion" FOREIGN KEY ("promotion_id") REFERENCES "promotions"("id") ON DELETE CASCADE ON UPDATE CASCADE,
        CONSTRAINT "FK_promotion_products_product" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE
      )
    `);
    await queryRunner.query(`
      INSERT INTO "promotion_products" ("promotion_id", "product_id")
      SELECT "id", "product_id" FROM "promotions" WHERE "product_id" IS NOT NULL
      ON CONFLICT DO NOTHING
    `);
    await queryRunner.query(`ALTER TABLE "promotions" DROP CONSTRAINT IF EXISTS "FK_promotions_product"`);
    await queryRunner.query(`ALTER TABLE "promotions" DROP COLUMN IF EXISTS "product_id"`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "promotions" ADD COLUMN "product_id" integer`);
    await queryRunner.query(`
      UPDATE "promotions" promotion SET "product_id" = association."product_id"
      FROM (
        SELECT DISTINCT ON ("promotion_id") "promotion_id", "product_id"
        FROM "promotion_products" ORDER BY "promotion_id", "product_id"
      ) association WHERE promotion."id" = association."promotion_id"
    `);
    await queryRunner.query(`ALTER TABLE "promotions" ADD CONSTRAINT "FK_promotions_product" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE SET NULL`);
    await queryRunner.query(`DROP TABLE "promotion_products"`);
    await queryRunner.query(`ALTER TABLE "promotions" DROP COLUMN "discount_percent"`);
  }
}