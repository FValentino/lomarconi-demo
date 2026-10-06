# Tenant scope

Transaction-scoped tenant context for Row Level Security. This is step 2 of the RLS rollout: the
database already enforces `tenant_id = public.current_tenant_id()` on `categories`, `products`,
`product_images`, `promotions`, `promotion_products` and `"User"`, and `business_settings` allows
`SELECT` with no tenant (bootstrap reads) but restricts `UPDATE` to the row that matches the
current tenant. This module makes the app set that tenant before it queries, so the future DSN flip
from `postgres` (owner, bypasses RLS) to `abrazo_app` (restricted, subject to RLS) does not turn
every query into zero rows.

Until the DSN is flipped the layer is inert: `set_config(..., true)` inside a transaction is a no-op
for a superuser, so behavior is unchanged today.

## API

- `withTenant(tenantId, fn)` — validates the id is a UUID, opens ONE transaction, runs
  `SELECT set_config('app.current_tenant', $1, true)` on it, and executes `fn(manager)` with that
  transaction's `EntityManager` published to an `AsyncLocalStorage`. Everything `fn` queries through
  the repositories rides the same connection, so the setting is visible to every statement.
- `getManager()` — the ambient `EntityManager` inside `withTenant`, otherwise the DataSource's root
  manager. Bootstrap reads (`business_settings` by domain) and tooling therefore keep working with
  no tenant set.
- `getRepo(entity)` — `getManager().getRepository(entity)`. Repositories use this instead of
  `(await getDatabase()).getRepository(...)`.
- `runTransaction(fn)` — `manager.transaction(...)` on the ambient manager. Inside a scope that
  becomes a SAVEPOINT on the same connection; outside it opens a plain transaction, which is what
  `db.transaction(...)` did before.

## Rules

- **Why LOCAL (`true`)**: Supabase's session pooler reuses connections across requests. A plain
  `SET` would survive the transaction and hand the next request the previous tenant's id. `true`
  ties the setting to the transaction, so it is dropped on COMMIT/ROLLBACK.
- **Never open a second transaction inside `withTenant`**: a nested `db.transaction(...)` checks out
  a different pooled connection, which never saw the `set_config` — RLS would silently return zero
  rows for the rest of that nested block. Use `runTransaction`, which reuses the ambient manager.
- **Nesting**: entry points wrap once (server actions, `getAdminUser`, public readers, admin pages).
  Services and repositories never wrap. A nested `withTenant` for the same tenant reuses the current
  scope; for a *different* tenant it throws, because switching tenants mid-transaction is always a
  bug.
- **Bootstrap reads stay outside**: resolving host → tenant (`business_settings` by domain) must run
  with no tenant set, before any transaction exists. Wrap only the queries that follow it.

## Tradeoffs

- Every tenant-scoped read now pays for a transaction. It is a short-lived connection checkout, and
  it is the only way to keep the setting attached to the connection a pooled environment can reuse.
- `AsyncLocalStorage` costs some context-tracking overhead per await. Accepted: the alternative
  (passing a manager through every service signature) would touch every call site.
- Fallback behavior outside a scope is the pre-RLS behavior. Tooling (`scripts/`, the migration
  runner) connects as the owner role: it opens `getOwnerDatabase()` or `createMigrationDataSource()`,
  both of which resolve `DATABASE_URL_OWNER ?? DATABASE_URL`, and calling the owner helper pins that
  process to the owner DSN — so queries falling back through `getManager()` → `getDatabase()` also
  run as owner and bypass RLS, while the app itself keeps reading `DATABASE_URL`.

## Tests

Run `npm run test:tenant-isolation` against a disposable database after applying tenant isolation,
RLS and login-rate-limit migrations. It creates temporary tenant fixtures, checks tenant-scoped
repository behavior and `withTenant()` transaction semantics, then checks RLS as `abrazo_app`.
Configure `DATABASE_URL_OWNER` with the owner DSN and `DATABASE_URL_APP` with the restricted
`abrazo_app` DSN; the app DSN is used only by the RLS checks, so this test does not require flipping
`DATABASE_URL`.
