import type { Promotion } from "@/backend/entities/Promotion";
import type { PromotionDTO } from "@/backend/types/promotion.type";

export function mapPromotionToDTO(promotion: Promotion): PromotionDTO {
  return {
    id: promotion.id,
    title: promotion.title,
    description: promotion.description,
    detail: promotion.detail,
    image_url: promotion.image_url,
    image_alt: promotion.image_alt,
    href: promotion.href,
    cta_text: promotion.cta_text,
    is_active: promotion.is_active,
    sort_order: promotion.sort_order,
    discount_percent: Number(promotion.discount_percent),
    product_ids: (promotion.products ?? []).map((product) => product.id),
    category_id: promotion.category_id,
  };
}