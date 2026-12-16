import type { CategoryDTO } from "@/backend/types/category.type";
import type { ProductDTO } from "@/backend/types/product.type";
import type { PromotionDTO } from "@/backend/types/promotion.type";
import { createPromotionAction, updatePromotionAction } from "@/app/admin/actions";
import { AdminCheckbox, AdminField, AdminSelect, AdminSubmit, AdminTextArea } from "@/features/admin/AdminComponents";
import { ImageUploader } from "@/features/admin/image-upload/ImageUploader";

export function PromotionForm({ promotion, categories, products }: {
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
        <AdminField label="Enlace" name="href" defaultValue={promotion?.href ?? "/trabajos"} required />
        <AdminField label="Orden" name="sort_order" type="number" min={0} step={1} defaultValue={promotion?.sort_order ?? 0} required />
        <AdminField label="Descuento automático (%)" name="discount_percent" type="number" min={0} max={99.99} step={0.01} defaultValue={promotion?.discount_percent ?? 0} required />
        <AdminField label="Texto alternativo de imagen" name="image_alt" defaultValue={promotion?.image_alt} />
        <AdminSelect label="Categoría relacionada (opcional)" name="category_id" defaultValue={promotion?.category_id ?? ""} options={[{ value: "", label: "Sin categoría" }, ...categories.map((category) => ({ value: category.id, label: category.name }))]} />
      </div>
      <ImageUploader
        target="promotion"
        ownerId={promotion?.id}
        multiple={false}
        legend="Imagen de la promoción"
        initialUrls={promotion?.image_url ? [promotion.image_url] : []}
      />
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