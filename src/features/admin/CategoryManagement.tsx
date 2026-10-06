import type { CategoryDTO } from "@/backend/types/category.type";
import { deleteCategoryAction, toggleCategoryActiveAction } from "@/app/admin/actions";
import { AdminLinkButton, AdminNotice, AdminPanel, AdminPageHeader } from "@/features/admin/AdminComponents";
import { CategoryForm } from "@/features/admin/CategoryForm";
import { ConfirmDeleteForm } from "@/features/admin/ConfirmDeleteForm";

export function CategoryManagement({ categories, notice, error }: {
  categories: CategoryDTO[];
  notice?: string;
  error?: string;
}) {
  return (
    <AdminPanel>
      <AdminPageHeader
        eyebrow="Catálogo"
        title="Categorías"
        description="Organizá productos en grupos fáciles de explorar."
        action={<AdminLinkButton href="/admin/categorias/nuevo">Nueva categoría</AdminLinkButton>}
      />
      <AdminNotice notice={notice} error={error} />
      <div className="divide-y divide-ink/10 border-y border-ink/10">
        {categories.map((category) => (
          <details key={category.id} className="group py-4">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3">
              <span>
                <span className="block font-medium text-ink">{category.name}</span>
                <span className="mt-1 block text-sm text-ink/60">{category.product_count} productos · {category.is_active ? "Visible" : "Oculta"}</span>
              </span>
              <span aria-hidden="true" className="text-ink/50 group-open:rotate-180">⌄</span>
            </summary>
            <div className="mt-4 border-t border-ink/10 pt-4">
              <CategoryForm category={category} />
              <div className="mt-4 flex justify-between border-t border-ink/10 pt-3">
                <form action={toggleCategoryActiveAction}>
                  <input type="hidden" name="id" value={category.id} />
                  <button type="submit" className="min-h-10 rounded-lg border border-ink/20 px-3 text-sm font-medium text-ink hover:bg-secondary/40">{category.is_active ? "Ocultar" : "Mostrar"}</button>
                </form>
                <ConfirmDeleteForm action={deleteCategoryAction} id={category.id} label={category.name} />
              </div>
            </div>
          </details>
        ))}
      </div>
      {categories.length === 0 ? <p className="py-8 text-sm text-ink/65">Todavía no hay categorías.</p> : null}
    </AdminPanel>
  );
}