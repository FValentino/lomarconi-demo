import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { withTenant } from "@/backend/db/tenant-scope";
import { ProductManagement } from "@/features/admin/ProductManagement";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminProductsPage({ searchParams }: {
  searchParams: Promise<{ notice?: string | string[]; error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  // Serialized on purpose: these queries share withTenant's single connection.
  const [products, categories] = await withTenant(admin.tenant_id, async () => {
    const products = await ProductService.getAll(admin.tenant_id);
    const categories = await CategoryService.getAll(admin.tenant_id);
    return [products, categories] as const;
  });
  const query = await searchParams;
  return (
    <ProductManagement
      products={products}
      categories={categories}
      notice={Array.isArray(query.notice) ? query.notice[0] : query.notice}
      error={Array.isArray(query.error) ? query.error[0] : query.error}
    />
  );
}