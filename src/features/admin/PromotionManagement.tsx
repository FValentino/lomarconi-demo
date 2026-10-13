import type { CategoryDTO } from "@/backend/types/category.type";
import type { ProductDTO } from "@/backend/types/product.type";
import type { PromotionDTO } from "@/backend/types/promotion.type";
import { deletePromotionAction } from "@/app/admin/actions";
import { AdminLinkButton, AdminNotice, AdminPanel, AdminPageHeader } from "@/features/admin/AdminComponents";
import { ConfirmDeleteForm } from "@/features/admin/ConfirmDeleteForm";
import { PromotionForm } from "@/features/admin/PromotionForm";

export function PromotionManagement({ promotions, categories, products, notice, error }: {
  promotions: PromotionDTO[];
  categories: CategoryDTO[];
  products: ProductDTO[];
  notice?: string;
  error?: string;
}) {
  return (
    <AdminPanel>
      <AdminPageHeader
        eyebrow="Página de inicio"
        title="Promociones"
        description="Publicá ofertas y novedades que aparecen en la portada."
        action={<AdminLinkButton href="/admin/promociones/nuevo">Nueva promoción</AdminLinkButton>}
      />
      <AdminNotice notice={notice} error={error} />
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