import { AdminLinkButton, AdminNotice, AdminPanel, AdminPageHeader } from "@/features/admin/AdminComponents";
import { CategoryForm } from "@/features/admin/CategoryForm";
import { requireAdmin } from "@/lib/admin-auth";

export default async function NewCategoryPage({ searchParams }: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  await requireAdmin();
  const query = await searchParams;
  const error = Array.isArray(query.error) ? query.error[0] : query.error;

  return (
    <AdminPanel>
      <AdminPageHeader
        eyebrow="Catálogo"
        title="Nueva categoría"
        description="Agrupá productos en una categoría. El slug se genera solo a partir del nombre."
        action={<AdminLinkButton href="/admin/categorias" tone="ghost">Volver a categorías</AdminLinkButton>}
      />
      <AdminNotice error={error} />
      <div className="max-w-3xl">
        <CategoryForm />
      </div>
    </AdminPanel>
  );
}