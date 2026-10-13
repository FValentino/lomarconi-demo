import type { MigrationInterface, QueryRunner } from "typeorm";

export class AdminLoginRateLimit20261006000000 implements MigrationInterface {
  name = "AdminLoginRateLimit20261006000000";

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
      CREATE TABLE IF NOT EXISTS "admin_login_rate_limits" (
        "tenant_id" uuid NOT NULL REFERENCES "business_settings"("id") ON DELETE CASCADE,
        "identity_hash" char(64) NOT NULL,
        "window_started_at" timestamptz NOT NULL,
        "attempts" integer NOT NULL CHECK ("attempts" > 0),
        "blocked_until" timestamptz,
        CONSTRAINT "PK_admin_login_rate_limits" PRIMARY KEY ("tenant_id", "identity_hash")
      )
    `);
    await queryRunner.query(`ALTER TABLE "admin_login_rate_limits" ENABLE ROW LEVEL SECURITY`);
    await queryRunner.query(`DROP POLICY IF EXISTS "admin_login_rate_limits_tenant_all" ON "admin_login_rate_limits"`);
    await queryRunner.query(`
      CREATE POLICY "admin_login_rate_limits_tenant_all" ON "admin_login_rate_limits"
      FOR ALL TO abrazo_app
      USING ("tenant_id" = public.current_tenant_id())
      WITH CHECK ("tenant_id" = public.current_tenant_id())
    `);
    await queryRunner.query(`
      GRANT SELECT, INSERT, UPDATE, DELETE ON "admin_login_rate_limits" TO abrazo_app
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "admin_login_rate_limits"`);
  }
}
