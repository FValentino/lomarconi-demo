This is the Abrazo de Oso storefront and administration app, built with Next.js.

## Security rollout

Admin login attempts are limited per tenant and normalized email in PostgreSQL. Before deploying a
version containing this feature, apply `scripts/migrations/20261006_admin_login_rate_limits.sql` in
Supabase SQL Editor as the database owner. Do not use `npm run db:migrate` on a database whose
schema migrations were provisioned outside TypeORM's migration history: that command also attempts
to run legacy initial-schema migrations.

Keep `DATABASE_URL_OWNER` configured for migrations and tooling, and use the restricted
`abrazo_app` connection for `DATABASE_URL`. `src/proxy.ts` adds a CSP nonce and security headers,
and performs an early admin-route redirect; the admin layout and each server action still verify
the signed session independently.

## Getting started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
