import type { Metadata } from "next";
import Link from "next/link";
import { ResetPasswordForm } from "@/features/admin/ResetPasswordForm";
import { getCurrentTenant } from "@/lib/current-tenant";

export const metadata: Metadata = { title: "Cambiar contraseña" };

export default async function AdminPasswordResetPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const query = await searchParams;
  const token = typeof query.token === "string" ? query.token.trim() : "";
  const tenant = await getCurrentTenant();
  const brandName = tenant?.business_name.trim() || "Panel";

  return (
    <main className="texture-linen flex min-h-screen items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-ink/10 bg-background p-7 shadow-soft sm:p-10">
        <Link href="/" className="text-sm font-medium text-ink/70 underline underline-offset-4">Volver a la tienda</Link>
        <p className="mt-8 text-xs font-semibold uppercase text-ink/65">{brandName}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink">Cambiar contraseña</h1>
        {token ? (
          <>
            <p className="mt-2 text-sm text-ink/70">Elegí tu contraseña nueva. Tiene que tener al menos 12 caracteres.</p>
            <ResetPasswordForm token={token} />
          </>
        ) : (
          <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">
            El link es inválido o expiró. Pedí uno nuevo.
          </p>
        )}
      </section>
    </main>
  );
}