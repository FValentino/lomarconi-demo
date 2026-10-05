import type { CategoryDTO } from "@/backend/types/category.type";
import type { ProductDTO } from "@/backend/types/product.type";
import {
  deleteProductAction,
  toggleProductActiveAction,
  toggleProductFeaturedAction,
} from "@/app/admin/actions";
import { AdminPanel, AdminPageHeader, AdminNotice } from "@/features/admin/AdminComponents";
import { ConfirmDeleteForm } from "@/features/admin/ConfirmDeleteForm";
import { ProductForm } from "@/features/admin/ProductForm";

export function ProductManagement({ products, categories, notice, error }: {
  products: ProductDTO[];
  categories: CategoryDTO[];
  notice?: string;
  error?: string;
}) {
  return (
    <AdminPanel>
      <AdminPageHeader eyebrow="Catálogo" title="Productos" description={`${products.length} productos registrados. Los cambios se reflejan en el catálogo público.`} />
      <AdminNotice notice={notice} error={error} />
      <details className="mb-8 border-y border-ink/15 py-4" open={products.length === 0}>
        <summary className="cursor-pointer list-none text-base font-semibold text-ink">Agregar producto <span aria-hidden="true" className="ml-1 text-ink/50">+</span></summary>
        <div className="pt-5"><ProductForm categories={categories} /></div>
      </details>
      <div className="divide-y divide-ink/10 border-y border-ink/10">
        {products.map((product) => (
          <details key={product.id} className="group py-4">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4">
              <span className="min-w-0">
                <span className="block truncate font-medium text-ink">{product.name}</span>
                <span className="mt-1 block text-sm text-ink/60">
                  {product.current_price < product.price ? (
                    <><strong className="text-green-800">${product.current_price.toLocaleString("es-AR")} · -{product.discount_percent}%</strong> <s>${product.price.toLocaleString("es-AR")}</s> · </>
                  ) : `$${product.price.toLocaleString("es-AR")} · `}
                  {product.stock} en stock · {product.categories?.name ?? "Sin categoría"}
                </span>
              </span>
              <span className="flex items-center gap-3">
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.is_active ? "bg-green-100 text-green-900" : "bg-secondary/60 text-ink/70"}`}>{product.is_active ? "Publicado" : "Oculto"}</span>
                <span aria-hidden="true" className="text-ink/50 group-open:rotate-180">⌄</span>
              </span>
            </summary>
            <div className="mt-5 border-t border-ink/10 pt-5">
              <ProductForm categories={categories} product={product} compact />
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
                <div className="flex flex-wrap gap-2">
                  <form action={toggleProductActiveAction}>
                    <input type="hidden" name="id" value={product.id} />
                    <button type="submit" className="min-h-10 rounded-lg border border-ink/20 px-3 text-sm font-medium text-ink hover:bg-secondary/40">
                      {product.is_active ? "Ocultar" : "Publicar"}
                    </button>
                  </form>
                  <form action={toggleProductFeaturedAction}>
                    <input type="hidden" name="id" value={product.id} />
                    <button type="submit" className="min-h-10 rounded-lg border border-ink/20 px-3 text-sm font-medium text-ink hover:bg-secondary/40">
                      {product.is_feature ? "Quitar destacado" : "Destacar"}
                    </button>
                  </form>
                </div>
                <ConfirmDeleteForm action={deleteProductAction} id={product.id} label={product.name} />
              </div>
            </div>
          </details>
        ))}
      </div>
      {products.length === 0 ? <p className="py-8 text-sm text-ink/65">Todavía no hay productos en la base de datos.</p> : null}
    </AdminPanel>
  );
}