import Link from "next/link";
import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { withTenant } from "@/backend/db/tenant-scope";
import { AdminLinkButton, AdminNotice, AdminPanel, AdminPageHeader } from "@/features/admin/AdminComponents";
import { PromotionForm } from "@/features/admin/PromotionForm";
import { requireAdmin } from "@/lib/admin-auth";

export default async function NewPromotionPage({ searchParams }: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  // Serialized on purpose: these queries share withTenant's single connection.
  const [categories, products] = await withTenant(admin.tenant_id, async () => {
    const categories = await CategoryService.getAll(admin.tenant_id);
    const products = await ProductService.getAll(admin.tenant_id);
    return [categories, products] as const;
  });
  const query = await searchParams;
  const error = Array.isArray(query.error) ? query.error[0] : query.error;

  return (
    <AdminPanel>
      <AdminPageHeader
        eyebrow="Página de inicio"
        title="Nueva promoción"
        description="Publicá una oferta en la portada y elegí qué productos entran al descuento."
        action={<AdminLinkButton href="/admin/promociones" tone="ghost">Volver a promociones</AdminLinkButton>}
      />
      <AdminNotice error={error} />
      {products.length === 0 ? (
        <p className="mb-6 rounded-lg border border-ink/15 bg-secondary/40 px-4 py-3 text-sm text-ink/80">
          Todavía no hay productos. <Link href="/admin/productos/nuevo" className="underline">Creá el primero</Link> para poder incluirlo en el descuento.
        </p>
      ) : null}
      <div className="max-w-3xl">
        <PromotionForm categories={categories} products={products} />
      </div>
    </AdminPanel>
  );
}