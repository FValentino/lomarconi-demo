import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { PromotionService } from "@/backend/services/promotion.service";
import { withTenant } from "@/backend/db/tenant-scope";
import { PromotionManagement } from "@/features/admin/PromotionManagement";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminPromotionsPage({ searchParams }: {
  searchParams: Promise<{ notice?: string | string[]; error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  // Serialized on purpose: these queries share withTenant's single connection.
  const [promotions, categories, products] = await withTenant(admin.tenant_id, async () => {
    const promotions = await PromotionService.getAllForTenant(admin.tenant_id);
    const categories = await CategoryService.getAll(admin.tenant_id);
    const products = await ProductService.getAll(admin.tenant_id);
    return [promotions, categories, products] as const;
  });
  const query = await searchParams;
  return (
    <PromotionManagement
      promotions={promotions}
      categories={categories}
      products={products}
      notice={Array.isArray(query.notice) ? query.notice[0] : query.notice}
      error={Array.isArray(query.error) ? query.error[0] : query.error}
    />
  );
}