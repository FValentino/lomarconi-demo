import assert from "node:assert/strict";
import pg from "pg";
import type { Pool } from "pg";
import type { DataSource } from "typeorm";
import { getManager, getRepo, runTransaction, withTenant } from "@/backend/db/tenant-scope";
import { Product } from "@/backend/entities/Product";
import { ProductService } from "@/backend/services/product.service";

export interface ScopeFixtures {
  tenantAId: string;
  tenantBId: string;
  categoryBId: string;
  productAId: string;
  productBId: string;
  productSlug: string;
}

interface SettingRow {
  setting: string | null;
}

interface PidRow {
  pid: number;
}

interface TxRow {
  txid: string | number;
}

type RaceOutcome =
  | { kind: "rejected"; error: unknown }
  | { kind: "resolved" }
  | { kind: "timeout" };

function ownerDsn(): string {
  const dsn = process.env.DATABASE_URL_OWNER ?? process.env.DATABASE_URL;
  if (!dsn) {
    throw new Error("Set DATABASE_URL (or DATABASE_URL_OWNER) to run the tenant scope checks");
  }
  return dsn;
}

function sslFor(dsn: string): boolean | { rejectUnauthorized: boolean } {
  const isLocal = dsn.includes("localhost") || dsn.includes("127.0.0.1");
  return isLocal ? false : { rejectUnauthorized: false };
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function ownerPool(database: DataSource): Pool {
  const { master } = database.driver as unknown as { master?: Pool };
  assert.ok(master, "the owner DataSource does not expose its connection pool");
  return master;
}

async function raceOutcome(promise: Promise<unknown>): Promise<RaceOutcome> {
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([
      promise.then(
        (): RaceOutcome => ({ kind: "resolved" }),
        (error: unknown): RaceOutcome => ({ kind: "rejected", error }),
      ),
      new Promise<RaceOutcome>((resolve) => {
        timer = setTimeout(() => resolve({ kind: "timeout" }), 3000);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function runTenantScopeChecks(database: DataSource, fixtures: ScopeFixtures): Promise<void> {
  await checkContextOnScopedConnection(fixtures);
  await checkSettingIsTransactionLocal(fixtures);
  await checkNestedSameTenantReusesScope(fixtures);
  await checkNestedDifferentTenantRejected(fixtures);
  await checkInvalidUuidRejectedBeforeTransaction(database);
  await checkSavepointFailureKeepsScope(fixtures);
  await checkEndToEndThroughScope(fixtures);
  console.info("Tenant scope transaction checks passed.");
}

export async function runRlsChecks(fixtures: ScopeFixtures): Promise<void> {
  const dsn = process.env.DATABASE_URL_APP;
  if (!dsn) {
    throw new Error("Set DATABASE_URL_APP to the restricted application-role DSN to run the RLS checks");
  }

  const client = new pg.Client({ connectionString: dsn, ssl: sslFor(dsn) });
  await client.connect();
  try {
    const { rows: users } = await client.query<{ current_user: string }>(
      "SELECT current_user",
    );
    const currentRole = users[0]?.current_user ?? "";
    assert.ok(currentRole, "RLS checks must connect as a real database role");
    assert.notEqual(currentRole, "postgres", "RLS checks must not run as the owner/superuser role");
    const { rows: privileges } = await client.query<{ can_insert: boolean }>(
      "SELECT has_table_privilege(current_user, 'public.products', 'INSERT') AS can_insert",
    );
    assert.equal(privileges[0]?.can_insert, true, `${currentRole} must have INSERT privilege for the RLS check`);
    const { rows: rateLimitPrivileges } = await client.query<{ can_insert: boolean }>(
      "SELECT has_table_privilege(current_user, 'public.admin_login_rate_limits', 'INSERT') AS can_insert",
    );
    assert.equal(rateLimitPrivileges[0]?.can_insert, true, `${currentRole} must be able to use its login rate-limit table`);

    await client.query("BEGIN");
    await client.query("SELECT set_config('app.current_tenant', $1, true)", [fixtures.tenantAId]);
    const { rows: foreignRows } = await client.query<{ count: number }>(
      "SELECT count(*)::int AS count FROM products WHERE id = $1",
      [fixtures.productBId],
    );
    assert.equal(Number(foreignRows[0]?.count), 0, "RLS must hide another tenant's product");
    const { rows: foreignTenantRows } = await client.query<{ count: number }>(
      "SELECT count(*)::int AS count FROM products WHERE tenant_id <> $1",
      [fixtures.tenantAId],
    );
    assert.equal(Number(foreignTenantRows[0]?.count), 0, "RLS must hide every other tenant's product");
    const { rows: foreignLimitRows } = await client.query<{ count: number }>(
      `SELECT count(*)::int AS count FROM admin_login_rate_limits WHERE tenant_id <> $1`,
      [fixtures.tenantAId],
    );
    assert.equal(Number(foreignLimitRows[0]?.count), 0, "RLS must hide another tenant's login limits");
    await client.query("COMMIT");

    await client.query("BEGIN");
    const { rows: context } = await client.query<{ setting: string | null }>(
      "SELECT current_setting('app.current_tenant', true) AS setting",
    );
    assert.equal(context[0]?.setting ?? "", "", "the no-tenant check must start without tenant context");
    const { rows: unscopedRows } = await client.query<{ count: number }>(
      "SELECT count(*)::int AS count FROM products",
    );
    assert.equal(Number(unscopedRows[0]?.count), 0, "RLS must fail closed when no tenant is set");
    await client.query("ROLLBACK");

    await client.query("BEGIN");
    await client.query("SELECT set_config('app.current_tenant', $1, true)", [fixtures.tenantAId]);
    await assert.rejects(
      client.query(
        `INSERT INTO products (tenant_id, name, description, price, category_id, slug)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          fixtures.tenantBId,
          "RLS cross-tenant insert",
          "Must be rejected",
          1,
          fixtures.categoryBId,
          `rls-cross-tenant-${fixtures.productBId}`,
        ],
      ),
      { code: "42501" },
      "RLS must reject an insert for another tenant",
    );
    await client.query("ROLLBACK");

    await client.query("BEGIN");
    await client.query("SELECT set_config('app.current_tenant', $1, true)", [fixtures.tenantAId]);
    await assert.rejects(
      client.query(
        `INSERT INTO admin_login_rate_limits
           (tenant_id, identity_hash, window_started_at, attempts)
         VALUES ($1, $2, now(), 1)`,
        [fixtures.tenantBId, "a".repeat(64)],
      ),
      { code: "42501" },
      "RLS must reject a login rate-limit row for another tenant",
    );
    await client.query("ROLLBACK");

    console.info(`Tenant RLS checks passed as ${currentRole}.`);
  } catch (error) {
    if (client.getTransactionStatus() !== "I") {
      await client.query("ROLLBACK");
    }
    throw error;
  } finally {
    await client.end();
  }
}

/** 1-3: the setting is on the scoped connection, repos share it, other connections never see it. */
async function checkContextOnScopedConnection(fixtures: ScopeFixtures): Promise<void> {
  const dsn = ownerDsn();
  const outsider = new pg.Client({ connectionString: dsn, ssl: sslFor(dsn) });
  await outsider.connect();
  try {
    await withTenant(fixtures.tenantAId, async (manager) => {
      const [context] = await manager.query<SettingRow[]>(
        "SELECT current_setting('app.current_tenant', true) AS setting",
      );
      assert.equal(context.setting, fixtures.tenantAId, "withTenant() must set app.current_tenant on its transaction");

      const [scoped] = await manager.query<PidRow[]>("SELECT pg_backend_pid() AS pid");
      const repo = await getRepo(Product);
      const runner = repo.queryRunner;
      assert.ok(runner, "getRepo() must run on the scoped transaction query runner");
      assert.equal(runner.isTransactionActive, true, "getRepo() must report an active transaction");
      const [viaRepo] = await repo.query<PidRow[]>("SELECT pg_backend_pid() AS pid");
      assert.equal(viaRepo.pid, scoped.pid, "manager and repository queries must share one backend");

      const outsiderPid = await outsider.query<PidRow>("SELECT pg_backend_pid() AS pid");
      const outsiderContext = await outsider.query<SettingRow>(
        "SELECT current_setting('app.current_tenant', true) AS setting",
      );
      assert.notEqual(outsiderPid.rows[0]?.pid, scoped.pid, "the second client must be an independent backend");
      assert.equal(
        outsiderContext.rows[0]?.setting ?? "",
        "",
        "app.current_tenant must not be visible on a separate connection",
      );
    });
  } finally {
    await outsider.end();
  }
}

/** 4: LOCAL semantics — the setting is gone from the very connection that issued it after COMMIT. */
async function checkSettingIsTransactionLocal(fixtures: ScopeFixtures): Promise<void> {
  const scopedPid = await withTenant(fixtures.tenantAId, async (manager) => {
    const [context] = await manager.query<SettingRow[]>(
      "SELECT current_setting('app.current_tenant', true) AS setting",
    );
    assert.equal(context.setting, fixtures.tenantAId, "withTenant() must set app.current_tenant on its transaction");
    const [row] = await manager.query<PidRow[]>("SELECT pg_backend_pid() AS pid");
    return String(row.pid);
  });

  const root = await getManager();
  let reconnectedToScope = false;
  for (let attempt = 0; attempt < 10 && !reconnectedToScope; attempt++) {
    const rows = await root.query<(SettingRow & PidRow)[]>(
      "SELECT pg_backend_pid() AS pid, current_setting('app.current_tenant', true) AS setting",
    );
    for (const row of rows) {
      assert.equal(
        row.setting ?? "",
        "",
        `app.current_tenant survived the COMMIT on backend ${row.pid}`,
      );
      reconnectedToScope ||= String(row.pid) === scopedPid;
    }
  }
  assert.ok(reconnectedToScope, `never read the scoped connection again (expected backend ${scopedPid})`);
}

/** 5: a nested same-tenant scope reuses the open transaction instead of pooling a second one. */
async function checkNestedSameTenantReusesScope(fixtures: ScopeFixtures): Promise<void> {
  await withTenant(fixtures.tenantAId, async (outer) => {
    const [outerTx] = await outer.query<TxRow[]>("SELECT txid_current() AS txid");
    const [outerPid] = await outer.query<PidRow[]>("SELECT pg_backend_pid() AS pid");
    const nested = await withTenant(fixtures.tenantAId, async (inner) => {
      const [innerTx] = await inner.query<TxRow[]>("SELECT txid_current() AS txid");
      const [innerPid] = await inner.query<PidRow[]>("SELECT pg_backend_pid() AS pid");
      return { sameManager: inner === outer, txid: innerTx.txid, pid: innerPid.pid };
    });
    assert.ok(nested.sameManager, "a nested withTenant() for the same tenant must reuse the ambient manager");
    assert.equal(String(nested.txid), String(outerTx.txid), "a nested withTenant() must not open a second transaction");
    assert.equal(nested.pid, outerPid.pid, "a nested withTenant() must stay on the same backend");
  });
}

/** 6: switching tenants inside an open scope is rejected instead of silently rebinding. */
async function checkNestedDifferentTenantRejected(fixtures: ScopeFixtures): Promise<void> {
  await withTenant(fixtures.tenantAId, async () => {
    let nestedRan = false;
    await assert.rejects(
      withTenant(fixtures.tenantBId, async () => {
        nestedRan = true;
      }),
      /already bound/,
    );
    assert.equal(nestedRan, false, "the nested callback must not run after a tenant mismatch");
  });
}

/** 7: uuid validation happens before any connection is checked out for a transaction. */
async function checkInvalidUuidRejectedBeforeTransaction(database: DataSource): Promise<void> {
  const pool = ownerPool(database);
  const max = pool.options.max ?? 10;
  const held = [];
  try {
    for (let i = 0; i < max; i++) {
      held.push(await pool.connect());
    }
    const outcome = await raceOutcome(withTenant("not-a-uuid", async () => "callback reached"));
    if (outcome.kind === "timeout") {
      assert.fail("withTenant('not-a-uuid') did not reject before opening a transaction (the pool was exhausted)");
    }
    if (outcome.kind === "resolved") {
      assert.fail("withTenant('not-a-uuid') resolved instead of rejecting");
    }
    assert.match(errorMessage(outcome.error), /Invalid tenant id/);
  } finally {
    for (const client of held) client.release();
  }
}

/** 8: a nested runTransaction failure rolls back only to its savepoint. */
async function checkSavepointFailureKeepsScope(fixtures: ScopeFixtures): Promise<void> {
  await withTenant(fixtures.tenantAId, async (manager) => {
    await assert.rejects(
      runTransaction((scoped) => scoped.query("SELECT * FROM tenant_scope_missing_relation")),
      /does not exist/i,
    );
    const [context] = await manager.query<SettingRow[]>(
      "SELECT current_setting('app.current_tenant', true) AS setting",
    );
    assert.equal(context.setting, fixtures.tenantAId, "the savepoint rollback must keep the tenant context");
    const repo = await getRepo(Product);
    const count = await repo.count({ where: { tenant_id: fixtures.tenantAId } });
    assert.ok(count >= 1, "scoped repository queries must keep working after a nested failure");
  });
}

/** 9: the existing isolation rules hold when the query is routed through withTenant(). */
async function checkEndToEndThroughScope(fixtures: ScopeFixtures): Promise<void> {
  const visibleAsA = await withTenant(fixtures.tenantAId, async () =>
    (await ProductService.getAll(fixtures.tenantAId)).map(({ id }) => id));
  assert.deepEqual(visibleAsA, [fixtures.productAId], "reading as tenant A must only list tenant A products");

  const visibleAsB = await withTenant(fixtures.tenantBId, async () =>
    (await ProductService.getAll(fixtures.tenantBId)).map(({ id }) => id));
  assert.deepEqual(visibleAsB, [fixtures.productBId], "reading as tenant B must only list tenant B products");

  const crossRead = await withTenant(fixtures.tenantBId, async () =>
    ProductService.getById(fixtures.productAId, fixtures.tenantBId));
  assert.equal(crossRead, null, "a tenant A product must stay invisible when reading as tenant B inside withTenant()");

  const bySlug = await withTenant(fixtures.tenantBId, async () =>
    ProductService.getBySlug(fixtures.productSlug, fixtures.tenantBId));
  assert.equal(bySlug?.id, fixtures.productBId, "the shared slug must resolve to tenant B's own product");
}
