import type { MigrationInterface, QueryRunner } from "typeorm";

export class HomeContent20261007000000 implements MigrationInterface {
  name = "HomeContent20261007000000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'abrazo_app') THEN
          RAISE EXCEPTION 'Role abrazo_app does not exist; apply the RLS setup first';
        END IF;
        IF to_regprocedure('public.current_tenant_id()') IS NULL THEN
          RAISE EXCEPTION 'public.current_tenant_id() does not exist; apply the RLS setup first';
        END IF;
      END $$
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "home_content" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "tenant_id" uuid NOT NULL REFERENCES "business_settings"("id") ON DELETE CASCADE,
        "content" jsonb NOT NULL DEFAULT '{}'::jsonb,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "UQ_home_content_tenant" ON "home_content"("tenant_id")
    `);
    await queryRunner.query(`ALTER TABLE "home_content" ENABLE ROW LEVEL SECURITY`);
    await queryRunner.query(`DROP POLICY IF EXISTS "home_content_tenant_all" ON "home_content"`);
    await queryRunner.query(`
      CREATE POLICY "home_content_tenant_all" ON "home_content"
      FOR ALL TO abrazo_app
      USING ("tenant_id" = public.current_tenant_id())
      WITH CHECK ("tenant_id" = public.current_tenant_id())
    `);
    await queryRunner.query(`
      GRANT SELECT, INSERT, UPDATE, DELETE ON "home_content" TO abrazo_app
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "home_content"`);
  }
}
