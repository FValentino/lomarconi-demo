import type { CategoryDTO } from "@/backend/types/category.type";
import { createCategoryAction, updateCategoryAction } from "@/app/admin/actions";
import { AdminCheckbox, AdminField, AdminSubmit } from "@/features/admin/AdminComponents";

export function CategoryForm({ category }: { category?: CategoryDTO }) {
  return (
    <form action={category ? updateCategoryAction : createCategoryAction} className="grid gap-4 sm:grid-cols-2">
      {category ? <input type="hidden" name="id" value={category.id} /> : null}
      <AdminField label="Nombre" name="name" defaultValue={category?.name} required />
      <AdminField label="Imagen (URL)" name="image" defaultValue={category?.image} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <AdminCheckbox label="Visible en catálogo" name="is_active" defaultChecked={category?.is_active ?? true} />
        <AdminSubmit label={category ? "Guardar" : "Crear categoría"} />
      </div>
    </form>
  );
}