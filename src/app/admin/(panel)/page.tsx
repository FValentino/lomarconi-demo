import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { PromotionService } from "@/backend/services/promotion.service";
import { withTenant } from "@/backend/db/tenant-scope";
import { AdminPageHeader, AdminPanel } from "@/features/admin/AdminComponents";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminHome() {
  const admin = await requireAdmin();
  // Serialized on purpose: these queries share withTenant's single connection.
  const [products, categories, promotions] = await withTenant(admin.tenant_id, async () => {
    const products = await ProductService.getAll(admin.tenant_id);
    const categories = await CategoryService.getAll(admin.tenant_id);
    const promotions = await PromotionService.getAllForTenant(admin.tenant_id);
    return [products, categories, promotions] as const;
  });
  const stats = [
    { label: "Productos activos", value: products.filter((item) => item.is_active).length, total: products.length },
    { label: "Categorías", value: categories.filter((item) => item.is_active).length, total: categories.length },
    { label: "Promociones visibles", value: promotions.filter((item) => item.is_active).length, total: promotions.length },
  ];

  return (
    <AdminPanel>
      <AdminPageHeader eyebrow="Panel de administración" title="Resumen" description="Gestioná el catálogo y la información que ve cada cliente." />
      <section aria-label="Estado de la tienda" className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="border-l-2 border-primary py-2 pl-4">
            <p className="text-sm text-ink/65">{stat.label}</p>
            <p className="mt-1 text-3xl font-semibold text-ink">{stat.value}<span className="ml-1 text-base font-normal text-ink/50">/ {stat.total}</span></p>
          </div>
        ))}
      </section>
    </AdminPanel>
  );
}