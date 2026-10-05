import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { ProductManagement } from "@/features/admin/ProductManagement";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminProductsPage({ searchParams }: {
  searchParams: Promise<{ notice?: string | string[]; error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  const [products, categories, query] = await Promise.all([
    ProductService.getAll(admin.tenant_id),
    CategoryService.getAll(admin.tenant_id),
    searchParams,
  ]);
  return (
    <ProductManagement
      products={products}
      categories={categories}
      notice={Array.isArray(query.notice) ? query.notice[0] : query.notice}
      error={Array.isArray(query.error) ? query.error[0] : query.error}
    />
  );
}