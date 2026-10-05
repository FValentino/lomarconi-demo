export interface PromotionDTO {
  id: string;
  title: string;
  description: string;
  detail: string | null;
  image_url: string | null;
  image_alt: string | null;
  href: string;
  cta_text: string;
  is_active: boolean;
  sort_order: number;
  discount_percent: number;
  product_ids: string[];
  category_id: string | null;
}

export type CreatePromotionDTO = Omit<PromotionDTO, "id">;
export type UpdatePromotionDTO = Partial<CreatePromotionDTO>;