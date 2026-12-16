# Lomarconi Alta Costura

Sitio público y panel de administración para vestidos a medida. El catálogo funciona como una
selección de diseños de referencia; las consultas se coordinan por WhatsApp y no hay pagos en línea.
La base técnica conserva el aislamiento por tenant para poder reutilizar el sistema sin mezclar datos.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- PostgreSQL with TypeORM and PostgreSQL Row Level Security
- Cloudflare R2 for image storage
- `pnpm` as the package manager

## How tenancy works

1. The request host is normalized to a domain.
2. `business_settings.domain` resolves that domain to a tenant id.
3. Every tenant-owned query runs inside `withTenant(tenantId, ...)`, which sets
   `app.current_tenant` for RLS.
4. Storefront content (`business_settings`, `home_content`, `design_config`) is read per tenant.
5. Admin users and sessions are tenant-scoped; the same email can exist in different stores.

The storefront never renders another store's content. When `DATABASE_URL` is absent during local
development, it serves the Lomarconi demo catalog and sample copy. Configured tenant data always
takes precedence; missing products and promotions degrade to empty sections.

The local demo includes reference photography from Unsplash. Replace it with images approved by
Lorena before publishing. The demo intentionally has no WhatsApp number, address, opening hours,
or fabricated testimonials.

## Requirements

- Node.js 20 or newer
- pnpm
- PostgreSQL with a restricted application role and an owner role
- A Cloudflare R2 bucket and public development URL

## Setup

```bash
pnpm install
cp .env.example .env.local
```

Fill `.env.local`:

- `DATABASE_URL` — restricted application role (RLS enforced)
- `DATABASE_URL_OWNER` — owner role, used only by migrations and provisioning scripts
- `AUTH_SECRET` — long random secret for signed admin sessions
- `NEXT_PUBLIC_SITE_URL` — fallback site URL only; canonical URLs, sitemap and robots use the
  request host at runtime
- `R2_*` — storage credentials and public URL

Apply the schema. If the database was provisioned outside TypeORM's migration history, apply the
SQL files under `scripts/migrations/` as the database owner. Otherwise:

```bash
pnpm db:migrate
```

Create the first store and its admin:

```bash
TENANT_DOMAIN=localhost \
TENANT_NAME="Lomarconi Alta Costura" \
TENANT_WHATSAPP="+54 9 11 0000-0000" \
ADMIN_EMAIL=admin@example.com \
ADMIN_PASSWORD="a-strong-password" \
pnpm tenant:create
```

The command is safe to re-run: an existing tenant or admin is reused. Emails are unique per
tenant, so create additional stores with a different `TENANT_DOMAIN` and `ADMIN_EMAIL`.

For a visual demo without a database, run `pnpm dev` with `DATABASE_URL` unset. Demo products,
process copy and category photography are served locally. To enable the WhatsApp flow, configure
the business phone number in the admin panel; do not use the example number above.

Start the app:

```bash
pnpm dev
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Storefront landing |
| `/nosotras` | Lorena's story |
| `/preguntas-frecuentes` | Process, timing and common questions |
| `/catalogo` | Public catalog |
| `/carrito` | Consultation list and WhatsApp message |
| `/admin` | Tenant admin panel |
| `/admin/diseno` | Brand, theme and home layout editor |
| `/sitemap.xml` | Per-host sitemap |
| `/robots.txt` | Per-host robots file |

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm typecheck` | TypeScript check |
| `pnpm lint` | ESLint |
| `pnpm tenant:create` | Create a store and its first admin |
| `pnpm admin:create` | Create an admin for an existing store |
| `pnpm admin:reset-link` | Generate a one-use password reset link |
| `pnpm db:generate` | Generate a TypeORM migration |
| `pnpm db:migrate` | Run migrations with the owner DSN |

Pure test scripts live under `scripts/test-*.ts` and are exposed as `pnpm test:<name>`.

## Cloudflare Workers

OpenNext packages the Next.js server for Workers; do not deploy the plain `next build` output
directly with Wrangler.

- Set the Workers build command to `npm run cf:build`.
- Set the Workers deploy command to `npx opennextjs-cloudflare deploy`.
- For a local build and deployment, run `npm run cf:deploy`.
- Configure the required application environment variables from `.env.example` in Cloudflare.
  Keep `DATABASE_URL_OWNER` out of the Worker runtime; it is only for migrations and provisioning.

## Operational notes

- Keep `DATABASE_URL_OWNER` out of the application runtime path. Only scripts and migrations use it.
- Admin login attempts are rate-limited per tenant and normalized email in PostgreSQL.
- `src/proxy.ts` adds CSP and security headers and performs an early admin-route redirect; each
  server action still verifies the signed session independently.
- Changing a store's domain can make it unreachable on the old host. Update DNS and
  `business_settings.domain` together.
