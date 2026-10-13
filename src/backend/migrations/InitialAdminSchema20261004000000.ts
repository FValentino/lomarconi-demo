import type { MigrationInterface, QueryRunner } from "typeorm";

export class InitialAdminSchema20261004000000 implements MigrationInterface {
  name = "InitialAdminSchema20261004000000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TYPE "User_role_enum" AS ENUM ('USER', 'ADMIN')`);
    await queryRunner.query(`
      CREATE TABLE "categories" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "tenant_id" uuid,
        "name" varchar NOT NULL,
        "slug" varchar NOT NULL UNIQUE,
        "image" text,
        "is_active" boolean DEFAULT true
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "products" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "tenant_id" uuid,
        "name" varchar NOT NULL,
        "description" text NOT NULL DEFAULT '',
        "price" numeric(12,2) NOT NULL,
        "stock" integer DEFAULT 0,
        "category_id" uuid NOT NULL,
        "is_active" boolean DEFAULT true,
        "is_feature" boolean DEFAULT false,
        "in_sale" boolean DEFAULT false,
        "sale" numeric(5,2) DEFAULT 0,
        "slug" varchar NOT NULL UNIQUE,
        CONSTRAINT "FK_products_category" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE CASCADE
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "product_images" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "tenant_id" uuid,
        "product_id" uuid NOT NULL,
        "url" text NOT NULL,
        "is_representative" boolean DEFAULT false,
        CONSTRAINT "FK_product_images_product" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "User" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "tenant_id" uuid,
        "email" varchar NOT NULL UNIQUE,
        "password" varchar NOT NULL,
        "name" varchar,
        "role" "User_role_enum" NOT NULL DEFAULT 'USER',
        "is_active" boolean NOT NULL DEFAULT true,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "promotions" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "tenant_id" uuid,
        "title" varchar NOT NULL,
        "description" text NOT NULL,
        "detail" text,
        "image_url" text,
        "image_alt" text,
        "href" varchar NOT NULL DEFAULT '/catalogo',
        "cta_text" varchar NOT NULL DEFAULT 'Ver productos',
        "is_active" boolean NOT NULL DEFAULT true,
        "sort_order" integer NOT NULL DEFAULT 0,
        "discount_percent" numeric(5,2) NOT NULL DEFAULT 0,
        "category_id" uuid,
        CONSTRAINT "FK_promotions_category" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE SET NULL
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "promotion_products" (
        "promotion_id" uuid NOT NULL,
        "product_id" uuid NOT NULL,
        CONSTRAINT "PK_promotion_products" PRIMARY KEY ("promotion_id", "product_id"),
        CONSTRAINT "FK_promotion_products_promotion" FOREIGN KEY ("promotion_id") REFERENCES "promotions"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_promotion_products_product" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "business_settings" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "domain" varchar NOT NULL UNIQUE DEFAULT 'localhost',
        "is_active" boolean NOT NULL DEFAULT true,
        "business_name" varchar NOT NULL DEFAULT 'Abrazo de Oso',
        "whatsapp_number" varchar,
        "instagram_url" varchar,
        "facebook_url" varchar,
        "business_hours" text,
        "address" text,
        "description" text,
        "updated_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`INSERT INTO "business_settings" ("domain", "is_active", "business_name") VALUES ('localhost', true, 'Abrazo de Oso')`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "promotion_products"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "business_settings"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "promotions"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "User"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "product_images"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "products"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "categories"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "User_role_enum"`);
  }
}