import { Product } from "@/backend/entities/Product";
import { GenericProductListDTO, ProductDTO } from "@/backend/types/product.type";

export function mapProductToDTO(product: Product): ProductDTO {
  const category = product.category;
  const activePromotion = (product.promotions ?? [])
    .filter((promotion) => promotion.is_active && Number(promotion.discount_percent) > 0)
    .sort((first, second) => Number(second.discount_percent) - Number(first.discount_percent))[0];
  const price = Number(product.price);
  const discount = activePromotion
    ? Number(activePromotion.discount_percent)
    : product.in_sale ? Number(product.sale ?? 0) : 0;

  return {
    id: product.id,
    name: product.name,
    description: product.description ?? "",
    price,
    current_price: Math.round(price * (1 - discount / 100) * 100) / 100,
    discount_percent: discount,
    active_promotion: activePromotion ? { id: activePromotion.id, title: activePromotion.title } : null,
    stock: product.stock ?? 0,
    category_id: product.category_id,
    is_active: Boolean(product.is_active),
    is_feature: Boolean(product.is_feature),
    in_sale: Boolean(product.in_sale),
    sale: product.sale === null || product.sale === undefined ? null : Number(product.sale),
    slug: product.slug,

    product_images: (product.product_images || []).map((img) => ({
      product_id: product.id,
      id: img.id,
      url: img.url,
      is_representative: Boolean(img.is_representative),
    })),

    categories: category
      ? {
          id: category.id,
          name: category.name,
          slug: category.slug,
          image: category.image,
          is_active: Boolean(category.is_active),
          product_count: 0,
        }
      : null,
  };
}

export function mapToListDTO(product: Product): GenericProductListDTO {
  const images = product.product_images || [];
  const image = images[0];

  return {
    id: product.id,
    name: product.name,
    price: Number(product.price),
    is_active: Boolean(product.is_active),
    product_image: {
      id: image?.id ?? 0,
      url: image?.url ?? ""
    }
  };
}
