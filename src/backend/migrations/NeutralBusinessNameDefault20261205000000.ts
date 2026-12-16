import type { MigrationInterface, QueryRunner } from "typeorm";

export class NeutralBusinessNameDefault20261205000000 implements MigrationInterface {
  name = "NeutralBusinessNameDefault20261205000000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "business_settings" ALTER COLUMN "business_name" SET DEFAULT 'Mi tienda'`);
    await queryRunner.query(`
      UPDATE "business_settings"
      SET "business_name" = 'Mi tienda'
      WHERE "domain" = 'localhost' AND "business_name" = 'Abrazo de Oso'
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "business_settings" ALTER COLUMN "business_name" SET DEFAULT 'Abrazo de Oso'`);
  }
}
