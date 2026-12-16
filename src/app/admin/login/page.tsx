import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/features/admin/LoginForm";
import { getAdminUser } from "@/lib/admin-auth";
import { getCurrentTenant } from "@/lib/current-tenant";

export const metadata: Metadata = { title: "Acceso de administración" };

export default async function AdminLoginPage() {
  if (await getAdminUser()) redirect("/admin");
  const tenant = await getCurrentTenant();
  const brandName = tenant?.business_name.trim() || "Panel";

  return (
    <main className="texture-linen flex min-h-screen items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-ink/10 bg-background p-7 shadow-soft sm:p-10">
        <Link href="/" className="text-sm font-medium text-ink/70 underline underline-offset-4">Volver a la tienda</Link>
        <p className="mt-8 text-xs font-semibold uppercase text-ink/65">{brandName}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink">Administración</h1>
        <p className="mt-2 text-sm text-ink/70">Ingresá con tu cuenta de administrador.</p>
        <LoginForm />
      </section>
    </main>
  );
}