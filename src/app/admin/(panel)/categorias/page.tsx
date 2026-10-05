import { CategoryService } from "@/backend/services/category.service";
import { CategoryManagement } from "@/features/admin/CategoryManagement";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminCategoriesPage({ searchParams }: {
  searchParams: Promise<{ notice?: string | string[]; error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  const [categories, query] = await Promise.all([
    CategoryService.getAllWithProducts(admin.tenant_id),
    searchParams,
  ]);
  return (
    <CategoryManagement
      categories={categories}
      notice={Array.isArray(query.notice) ? query.notice[0] : query.notice}
      error={Array.isArray(query.error) ? query.error[0] : query.error}
    />
  );
}