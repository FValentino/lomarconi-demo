import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { PromotionService } from "@/backend/services/promotion.service";
import { PromotionManagement } from "@/features/admin/PromotionManagement";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminPromotionsPage({ searchParams }: {
  searchParams: Promise<{ notice?: string | string[]; error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  const [promotions, categories, products, query] = await Promise.all([
    PromotionService.getAllForTenant(admin.tenant_id),
    CategoryService.getAll(admin.tenant_id),
    ProductService.getAll(admin.tenant_id),
    searchParams,
  ]);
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