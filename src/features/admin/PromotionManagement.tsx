import type { CategoryDTO } from "@/backend/types/category.type";
import type { ProductDTO } from "@/backend/types/product.type";
import type { PromotionDTO } from "@/backend/types/promotion.type";
import { createPromotionAction, deletePromotionAction, updatePromotionAction } from "@/app/admin/actions";
import { AdminCheckbox, AdminField, AdminNotice, AdminPanel, AdminPageHeader, AdminSelect, AdminSubmit, AdminTextArea } from "@/features/admin/AdminComponents";
import { ConfirmDeleteForm } from "@/features/admin/ConfirmDeleteForm";

function PromotionForm({ promotion, categories, products }: {
  promotion?: PromotionDTO;
  categories: CategoryDTO[];
  products: ProductDTO[];
}) {
  const action = promotion ? updatePromotionAction : createPromotionAction;
  return (
    <form action={action} className="space-y-4">
      {promotion ? <input type="hidden" name="id" value={promotion.id} /> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <AdminField label="Título" name="title" defaultValue={promotion?.title} required />
        <AdminField label="Texto del botón" name="cta_text" defaultValue={promotion?.cta_text ?? "Ver productos"} required />
        <AdminField label="Enlace" name="href" defaultValue={promotion?.href ?? "/catalogo"} required />
        <AdminField label="Orden" name="sort_order" type="number" min={0} step={1} defaultValue={promotion?.sort_order ?? 0} required />
        <AdminField label="Descuento automático (%)" name="discount_percent" type="number" min={0} max={99.99} step={0.01} defaultValue={promotion?.discount_percent ?? 0} required />
        <AdminField label="Imagen (URL)" name="image_url" defaultValue={promotion?.image_url} />
        <AdminField label="Texto alternativo de imagen" name="image_alt" defaultValue={promotion?.image_alt} />
        <AdminSelect label="Categoría relacionada (opcional)" name="category_id" defaultValue={promotion?.category_id ?? ""} options={[{ value: "", label: "Sin categoría" }, ...categories.map((category) => ({ value: category.id, label: category.name }))]} />
      </div>
      <fieldset className="rounded-lg border border-ink/15 p-4">
        <legend className="px-1 text-sm font-semibold text-ink">Productos incluidos en el descuento</legend>
        {products.length === 0 ? <p className="text-sm text-ink/65">Creá productos antes de asociarlos.</p> : (
          <div className="grid max-h-64 gap-x-6 gap-y-1 overflow-y-auto sm:grid-cols-2">
            {products.map((product) => (
              <label key={product.id} className="flex min-h-10 items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  name="product_ids"
                  value={product.id}
                  defaultChecked={promotion?.product_ids.includes(product.id)}
                  className="size-4 accent-ink"
                />
                <span className="min-w-0 flex-1 truncate">{product.name}</span>
                <span className="shrink-0 text-xs text-ink/60">${product.price.toLocaleString("es-AR")}</span>
              </label>
            ))}
          </div>
        )}
        {Number(promotion?.discount_percent ?? 0) > 0 ? (
          <p className="mt-3 text-xs text-ink/60">Descuento vigente: {promotion?.discount_percent}% sobre los productos seleccionados. Si otro descuento activo alcanza al mismo producto, se aplica solo el porcentaje más alto.</p>
        ) : null}
      </fieldset>
      <AdminTextArea label="Descripción" name="description" defaultValue={promotion?.description} required />
      <AdminTextArea label="Detalle adicional" name="detail" defaultValue={promotion?.detail} rows={2} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <AdminCheckbox label="Activa en la página de inicio" name="is_active" defaultChecked={promotion?.is_active ?? true} />
        <AdminSubmit label={promotion ? "Guardar promoción" : "Crear promoción"} />
      </div>
    </form>
  );
}

export function PromotionManagement({ promotions, categories, products, notice, error }: {
  promotions: PromotionDTO[];
  categories: CategoryDTO[];
  products: ProductDTO[];
  notice?: string;
  error?: string;
}) {
  return (
    <AdminPanel>
      <AdminPageHeader eyebrow="Página de inicio" title="Promociones" description="Publicá ofertas y novedades que aparecen en la portada." />
      <AdminNotice notice={notice} error={error} />
      <details className="mb-8 border-y border-ink/15 py-4" open={promotions.length === 0}>
        <summary className="cursor-pointer list-none font-semibold text-ink">Agregar promoción <span aria-hidden="true" className="ml-1 text-ink/50">+</span></summary>
        <div className="pt-5"><PromotionForm categories={categories} products={products} /></div>
      </details>
      <div className="divide-y divide-ink/10 border-y border-ink/10">
        {promotions.map((promotion) => (
          <details key={promotion.id} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span>
                <span className="block font-medium text-ink">{promotion.title}</span>
                <span className="mt-1 block text-sm text-ink/60">
                  {promotion.is_active ? "Activa" : "Pausada"} · {promotion.discount_percent}% · {promotion.product_ids.length} productos
                </span>
              </span>
              <span aria-hidden="true" className="text-ink/50 group-open:rotate-180">⌄</span>
            </summary>
            <div className="mt-4 border-t border-ink/10 pt-4">
              <PromotionForm promotion={promotion} categories={categories} products={products} />
              <div className="mt-4 flex justify-end border-t border-ink/10 pt-3">
                <ConfirmDeleteForm action={deletePromotionAction} id={promotion.id} label={promotion.title} />
              </div>
            </div>
          </details>
        ))}
      </div>
      {promotions.length === 0 ? <p className="py-8 text-sm text-ink/65">Todavía no hay promociones.</p> : null}
    </AdminPanel>
  );
}