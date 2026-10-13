-- Apply in Supabase SQL Editor as the database owner.
-- This standalone step avoids replaying the legacy TypeORM schema migrations
-- against a database whose schema was provisioned outside TypeORM's history.
BEGIN;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'abrazo_app') THEN
    RAISE EXCEPTION 'Role abrazo_app does not exist; apply the RLS setup first';
  END IF;

  IF to_regprocedure('public.current_tenant_id()') IS NULL THEN
    RAISE EXCEPTION 'public.current_tenant_id() does not exist; apply the RLS setup first';
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.admin_login_rate_limits (
  tenant_id uuid NOT NULL REFERENCES public.business_settings(id) ON DELETE CASCADE,
  identity_hash char(64) NOT NULL,
  window_started_at timestamptz NOT NULL,
  attempts integer NOT NULL CHECK (attempts > 0),
  blocked_until timestamptz,
  CONSTRAINT PK_admin_login_rate_limits PRIMARY KEY (tenant_id, identity_hash)
);

ALTER TABLE public.admin_login_rate_limits ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS admin_login_rate_limits_tenant_all ON public.admin_login_rate_limits;
CREATE POLICY admin_login_rate_limits_tenant_all ON public.admin_login_rate_limits
  FOR ALL TO abrazo_app
  USING (tenant_id = public.current_tenant_id())
  WITH CHECK (tenant_id = public.current_tenant_id());

GRANT SELECT, INSERT, UPDATE, DELETE
  ON TABLE public.admin_login_rate_limits TO abrazo_app;

COMMIT;
