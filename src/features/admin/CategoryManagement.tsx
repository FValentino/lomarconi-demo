import type { CategoryDTO } from "@/backend/types/category.type";
import { createCategoryAction, deleteCategoryAction, toggleCategoryActiveAction, updateCategoryAction } from "@/app/admin/actions";
import { AdminCheckbox, AdminField, AdminNotice, AdminPanel, AdminPageHeader, AdminSubmit } from "@/features/admin/AdminComponents";
import { ConfirmDeleteForm } from "@/features/admin/ConfirmDeleteForm";

function CategoryForm({ category }: { category?: CategoryDTO }) {
  return (
    <form action={category ? updateCategoryAction : createCategoryAction} className="grid gap-4 sm:grid-cols-2">
      {category ? <input type="hidden" name="id" value={category.id} /> : null}
      <AdminField label="Nombre" name="name" defaultValue={category?.name} required />
      <AdminField label="Slug (opcional)" name="slug" defaultValue={category?.slug} placeholder="Se genera desde el nombre" />
      <AdminField label="Imagen (URL)" name="image" defaultValue={category?.image} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <AdminCheckbox label="Visible en catálogo" name="is_active" defaultChecked={category?.is_active ?? true} />
        <AdminSubmit label={category ? "Guardar" : "Crear categoría"} />
      </div>
    </form>
  );
}

export function CategoryManagement({ categories, notice, error }: {
  categories: CategoryDTO[];
  notice?: string;
  error?: string;
}) {
  return (
    <AdminPanel>
      <AdminPageHeader eyebrow="Catálogo" title="Categorías" description="Organizá productos en grupos fáciles de explorar." />
      <AdminNotice notice={notice} error={error} />
      <section aria-label="Crear categoría" className="mb-8 border-y border-ink/15 py-5">
        <h2 className="mb-4 font-semibold text-ink">Nueva categoría</h2>
        <CategoryForm />
      </section>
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