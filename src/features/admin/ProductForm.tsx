import { randomUUID } from "node:crypto";
import type { CategoryDTO } from "@/backend/types/category.type";
import type { ProductDTO } from "@/backend/types/product.type";
import { createProductAction, updateProductAction } from "@/app/admin/actions";
import { AdminCheckbox, AdminField, AdminSelect, AdminSubmit, AdminTextArea } from "@/features/admin/AdminComponents";
import { ImageUploadBusyProvider } from "@/features/admin/ImageUploadBusyContext";
import { ImageUploader } from "@/features/admin/image-upload/ImageUploader";

export function ProductForm({ categories, product, compact = false }: {
  categories: CategoryDTO[];
  product?: ProductDTO;
  compact?: boolean;
}) {
  const action = product ? updateProductAction : createProductAction;
  const representative = product?.product_images.find((image) => image.is_representative);
  // Clave de idempotencia por render: en alta viaja como campo oculto para que el
  // server pueda reconocer y descartar reintentos del mismo submit.
  const submissionId = product ? null : randomUUID();

  return (
    <ImageUploadBusyProvider>
      <form action={action} className="space-y-4">
        {product ? <input type="hidden" name="id" value={product.id} /> : null}
        {submissionId ? <input type="hidden" name="submission_id" value={submissionId} /> : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminField label="Nombre" name="name" defaultValue={product?.name} required />
          <AdminField label="Precio base" name="price" type="number" min={0.01} step={0.01} defaultValue={product?.price} required />
          <AdminField label="Stock" name="stock" type="number" min={0} step={1} defaultValue={product?.stock ?? 0} required />
          <AdminSelect
            label="Categoría"
            name="category_id"
            required
            defaultValue={product?.category_id}
            options={categories.map((category) => ({ value: category.id, label: category.name }))}
          />
        </div>
        <AdminTextArea label="Descripción" name="description" defaultValue={product?.description} rows={compact ? 2 : 3} />
        <ImageUploader
          target="product"
          ownerId={product?.id}
          multiple
          legend="Imágenes del producto"
          initialUrls={product?.product_images.map((image) => image.url)}
          initialRepresentativeUrl={representative?.url}
        />
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <AdminCheckbox label="Visible en el catálogo" name="is_active" defaultChecked={product?.is_active ?? true} />
          <AdminCheckbox label="Destacado" name="is_feature" defaultChecked={product?.is_feature} />
        </div>
        {product?.active_promotion ? <p className="text-sm font-medium text-green-800">Promoción aplicada: {product.active_promotion.title} ({product.discount_percent}%)</p> : null}
        <div className="flex justify-end"><AdminSubmit label={product ? "Guardar producto" : "Crear producto"} /></div>
      </form>
    </ImageUploadBusyProvider>
  );
}