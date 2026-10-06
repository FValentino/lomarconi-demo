import Link from "next/link";
import { CategoryService } from "@/backend/services/category.service";
import { withTenant } from "@/backend/db/tenant-scope";
import { AdminLinkButton, AdminNotice, AdminPanel, AdminPageHeader } from "@/features/admin/AdminComponents";
import { ProductForm } from "@/features/admin/ProductForm";
import { requireAdmin } from "@/lib/admin-auth";

export default async function NewProductPage({ searchParams }: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  const [categories, query] = await Promise.all([
    withTenant(admin.tenant_id, () => CategoryService.getAll(admin.tenant_id)),
    searchParams,
  ]);
  const error = Array.isArray(query.error) ? query.error[0] : query.error;

  return (
    <AdminPanel>
      <AdminPageHeader
        eyebrow="Catálogo"
        title="Nuevo producto"
        description="Cargá un producto al catálogo. El slug se genera solo a partir del nombre."
        action={<AdminLinkButton href="/admin/productos" tone="ghost">Volver a productos</AdminLinkButton>}
      />
      <AdminNotice error={error} />
      {categories.length === 0 ? (
        <p className="mb-6 rounded-lg border border-ink/15 bg-secondary/40 px-4 py-3 text-sm text-ink/80">
          Todavía no hay categorías. <Link href="/admin/categorias/nuevo" className="underline">Creá la primera</Link> para poder asignarla.
        </p>
      ) : null}
      <div className="max-w-3xl">
        <ProductForm categories={categories} />
      </div>
    </AdminPanel>
  );
}