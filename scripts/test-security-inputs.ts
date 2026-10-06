import assert from "node:assert/strict";
import {
  imageUploadInputSchema,
  isSafeImageUrl,
  isSafePromotionHref,
  productImagesSchema,
  promotionCreateSchema,
} from "@/backend/validation/input";
import { MAX_IMAGE_BYTES } from "@/backend/types/image-upload.type";

async function main() {
  assert.equal(isSafePromotionHref("/catalogo"), true);
  assert.equal(isSafePromotionHref("https://example.com/oferta"), true);
  assert.equal(isSafePromotionHref("javascript:alert(1)"), false);
  assert.equal(isSafePromotionHref("//example.com"), false);
  assert.equal(isSafePromotionHref("https://user:password@example.com"), false);
  assert.equal(isSafeImageUrl("javascript:alert(1)"), false);
  assert.equal(productImagesSchema.safeParse([{ url: "javascript:alert(1)", is_representative: true }]).success, false);

  const promotion = {
    title: "Oferta",
    description: "Descuento",
    detail: null,
    image_url: null,
    image_alt: null,
    href: "javascript:alert(1)",
    cta_text: "Ver",
    is_active: true,
    sort_order: 0,
    discount_percent: 10,
    product_ids: [],
    category_id: null,
  };
  assert.equal(promotionCreateSchema.safeParse(promotion).success, false);

  const upload = {
    target: "product",
    ownerId: null,
    filename: "producto.jpg",
    contentType: "image/jpeg",
    fileSize: MAX_IMAGE_BYTES,
  };
  assert.equal(imageUploadInputSchema.safeParse(upload).success, true);
  assert.equal(
    imageUploadInputSchema.safeParse({ ...upload, fileSize: MAX_IMAGE_BYTES + 1 }).success,
    false,
  );

  console.info("Security input checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
