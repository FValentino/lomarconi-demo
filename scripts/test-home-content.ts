import assert from "node:assert/strict";
import { homeContentSectionInput } from "@/app/admin/home-content-form-data";
import { homeContentItemSchema, homeContentSectionSchema } from "@/backend/validation/input";
import type { HomeContentSectionData } from "@/backend/types/home-content.type";
import { normalizeTestimonials } from "@/features/landing/normalize-testimonials";

function testimonialFormData(puntuacion?: string): FormData {
  const formData = new FormData();
  formData.set("section", "testimonials");
  formData.set("item_row-0_titulo", "Ana");
  formData.set("item_row-0_contenido", "Excelente trabajo");
  formData.set("item_row-0_imagen", "");
  if (puntuacion !== undefined) formData.set("item_row-0_puntuacion", puntuacion);
  return formData;
}

function testimonialRows(formData: FormData): HomeContentSectionData[] {
  const input = homeContentSectionInput(formData);
  assert.equal(input.section, "testimonials");
  assert.equal(homeContentSectionSchema.safeParse(input).success, true);
  return input.data as HomeContentSectionData[];
}

function photoUrlsFormData(urls: string[]): FormData {
  const formData = testimonialFormData();
  formData.set("item_row-0_imagenes", urls.join("\n"));
  return formData;
}

function representativeFormData(urls: string[], representative: string): FormData {
  const formData = photoUrlsFormData(urls);
  formData.set("item_row-0_imagenes_representative", representative);
  return formData;
}

const FIRST_SAFE_PHOTO = "https://cdn.example.com/ana-1.jpg";
const SECOND_SAFE_PHOTO = "https://cdn.example.com/ana-2.jpg";
const unsafePhotoValues: unknown[] = [
  "http://cdn.example.com/ana.jpg",
  "//cdn.example.com/ana.jpg",
  "javascript:alert(1)",
  "data:image/svg+xml,%3Csvg%3E",
  "   ",
  42,
];

async function main() {
  const rated = testimonialRows(testimonialFormData("4"))[0];
  assert.equal(rated.puntuacion, 4);
  assert.equal(typeof rated.puntuacion, "number");

  const blank = testimonialRows(testimonialFormData(""))[0];
  assert.equal("puntuacion" in blank, false, "a blank select must be omitted, not coerced to 0");

  const absent = testimonialRows(testimonialFormData())[0];
  assert.equal("puntuacion" in absent, false);

  for (const invalid of [0, -1, 6, 1.5]) {
    const parsed = homeContentItemSchema.safeParse({
      titulo: "Ana",
      contenido: "Excelente trabajo",
      imagen: "",
      puntuacion: invalid,
    });
    assert.equal(parsed.success, false, `puntuacion=${invalid} must be rejected`);
  }
  assert.equal(
    homeContentSectionSchema.safeParse(homeContentSectionInput(testimonialFormData("6"))).success,
    false,
    "out-of-range puntuacion must be rejected end to end",
  );

  const stored: Record<string, unknown>[] = [1, 2, 3, 4, 5].map((puntuacion) => ({
    titulo: "Ana",
    contenido: "Excelente trabajo",
    puntuacion,
  }));
  stored.push({ titulo: "Legacy", contenido: "Sin puntuación" });
  stored.push({ titulo: "Inválido", contenido: "Fuera de rango", puntuacion: 9 });
  assert.deepEqual(
    normalizeTestimonials({ testimonials: stored }).map((item) => item.rating),
    [1, 2, 3, 4, 5, null, null],
  );
  assert.deepEqual(normalizeTestimonials({}), [], "missing testimonials must not use another store's copy");
  assert.deepEqual(
    normalizeTestimonials({ testimonials: [{ titulo: "", contenido: "" }] }),
    [],
    "invalid testimonials must not fall back to unrelated static copy",
  );

  const PHOTO_URL = "https://cdn.example.com/ana.jpg";
  const photoFormData = testimonialFormData();
  photoFormData.set("item_row-0_imagen", PHOTO_URL);
  assert.equal(testimonialRows(photoFormData)[0].imagen, PHOTO_URL, "the admin must persist a valid HTTPS image");

  const withPhoto = normalizeTestimonials({
    testimonials: [{ titulo: "Ana", contenido: "Excelente trabajo", imagen: PHOTO_URL }],
  })[0];
  assert.equal(withPhoto.image, PHOTO_URL, "a valid HTTPS image must reach the storefront");

  for (const imagen of [
    "http://cdn.example.com/ana.jpg",
    "//cdn.example.com/ana.jpg",
    "javascript:alert(1)",
    "data:image/svg+xml,%3Csvg%3E",
    "   ",
    42,
  ]) {
    const item = normalizeTestimonials({
      testimonials: [{ titulo: "Ana", contenido: "Excelente trabajo", imagen }],
    })[0];
    assert.equal(item.image, null, `unsafe or invalid imagen must become null: ${String(imagen)}`);
  }

  const withoutPhoto = normalizeTestimonials({
    testimonials: [{ titulo: "Ana", contenido: "Excelente trabajo" }],
  })[0];
  assert.deepEqual(
    {
      id: withoutPhoto.id,
      name: withoutPhoto.name,
      quote: withoutPhoto.quote,
      initials: withoutPhoto.initials,
      rating: withoutPhoto.rating,
      image: withoutPhoto.image,
    },
    { id: "t-1", name: "Ana", quote: "Excelente trabajo", initials: "A", rating: null, image: null },
  );
  // The multi-uploader submits newline-joined URLs; the parser splits them into an array
  // while the dedicated profile field is stored independently.
  const parsedPhotos = testimonialRows(photoUrlsFormData([FIRST_SAFE_PHOTO, "", SECOND_SAFE_PHOTO]))[0];
  assert.deepEqual(parsedPhotos.imagenes, [FIRST_SAFE_PHOTO, SECOND_SAFE_PHOTO]);
  assert.equal(parsedPhotos.imagen, "");

  const bothFields = testimonialFormData();
  bothFields.set("item_row-0_imagen", PHOTO_URL);
  bothFields.set("item_row-0_imagenes", [FIRST_SAFE_PHOTO, SECOND_SAFE_PHOTO].join("\n"));
  const parsedBoth = testimonialRows(bothFields)[0];
  assert.equal(parsedBoth.imagen, PHOTO_URL, "the profile photo must be parsed from its own field");
  assert.deepEqual(parsedBoth.imagenes, [FIRST_SAFE_PHOTO, SECOND_SAFE_PHOTO],
    "the gallery must be parsed independently of the profile photo");

  const photoSet = [FIRST_SAFE_PHOTO, SECOND_SAFE_PHOTO, "https://cdn.example.com/ana-3.jpg"];
  const chosenRepresentative = testimonialRows(representativeFormData(photoSet, photoSet[2]))[0];
  assert.deepEqual(chosenRepresentative.imagenes, [photoSet[2], photoSet[0], photoSet[1]],
    "the representative choice must reorder the gallery only");
  assert.equal(chosenRepresentative.imagen, "", "the gallery representative must not change the profile photo");

  const unmatchedRepresentative = testimonialRows(
    representativeFormData(photoSet, "https://cdn.example.com/ana-absent.jpg"),
  )[0];
  assert.deepEqual(unmatchedRepresentative.imagenes, photoSet,
    "a representative URL outside the gallery must leave the order unchanged");

  const blankRepresentative = testimonialRows(representativeFormData(photoSet, "   "))[0];
  assert.deepEqual(blankRepresentative.imagenes, photoSet,
    "a blank representative must leave the order unchanged");

  const manyPhotos = Array.from({ length: 15 }, (_, index) =>
    `https://cdn.example.com/ana-${index + 1}.jpg`,
  );
  assert.deepEqual(
    testimonialRows(photoUrlsFormData(manyPhotos))[0].imagenes,
    manyPhotos.slice(0, 12),
    "a testimonial cannot submit more than 12 photos",
  );
  assert.equal(
    homeContentItemSchema.safeParse({
      titulo: "Ana",
      contenido: "Excelente trabajo",
      imagen: "",
      imagenes: manyPhotos.slice(0, 13),
    }).success,
    false,
    "homeContentItemSchema must reject 13 photos",
  );

  for (const unsafe of unsafePhotoValues.filter((value) => typeof value !== "string" || value.trim() !== "")) {
    const parsed = homeContentItemSchema.safeParse({
      titulo: "Ana",
      contenido: "Excelente trabajo",
      imagen: "",
      imagenes: [unsafe],
    });
    assert.equal(parsed.success, false, `unsafe imagenes entry must be rejected: ${String(unsafe)}`);
  }
  assert.equal(
    homeContentItemSchema.safeParse({
      titulo: "Ana",
      contenido: "Excelente trabajo",
      imagen: "",
      imagenes: ["   "],
    }).success,
    true,
    "blank entries must stay empty-safe like the single imagen field",
  );

  const normalizedPhotos = normalizeTestimonials({
    testimonials: [{
      titulo: "Ana",
      contenido: "Excelente trabajo",
      imagenes: [FIRST_SAFE_PHOTO, SECOND_SAFE_PHOTO, ...unsafePhotoValues],
    }],
  })[0];
  assert.deepEqual(normalizedPhotos.images, [FIRST_SAFE_PHOTO, SECOND_SAFE_PHOTO],
    "unsafe or invalid stored photos must be dropped without changing order");
  assert.equal(normalizedPhotos.image, null,
    "gallery photos must never become the profile photo");

  const firstUnsafe = normalizeTestimonials({
    testimonials: [{ titulo: "Ana", contenido: "Excelente trabajo", imagenes: unsafePhotoValues }],
  })[0];
  assert.deepEqual(firstUnsafe.images, []);
  assert.equal(firstUnsafe.image, null);

  const profileOnly = normalizeTestimonials({
    testimonials: [{ titulo: "Ana", contenido: "Excelente trabajo", imagen: PHOTO_URL }],
  })[0];
  assert.equal(profileOnly.image, PHOTO_URL, "a stored profile photo must reach the storefront");
  assert.deepEqual(profileOnly.images, [], "a profile photo must never fill the gallery");

  const profileWithUnsafeGallery = normalizeTestimonials({
    testimonials: [{
      titulo: "Ana",
      contenido: "Excelente trabajo",
      imagen: PHOTO_URL,
      imagenes: unsafePhotoValues,
    }],
  })[0];
  assert.equal(profileWithUnsafeGallery.image, PHOTO_URL);
  assert.deepEqual(profileWithUnsafeGallery.images, []);

  const bothImages = normalizeTestimonials({
    testimonials: [{
      titulo: "Ana",
      contenido: "Excelente trabajo",
      imagen: PHOTO_URL,
      imagenes: [FIRST_SAFE_PHOTO, SECOND_SAFE_PHOTO],
    }],
  })[0];
  assert.equal(bothImages.image, PHOTO_URL, "the profile photo wins even when gallery photos exist");
  assert.deepEqual(bothImages.images, [FIRST_SAFE_PHOTO, SECOND_SAFE_PHOTO]);

  const unsafeProfileWithGallery = normalizeTestimonials({
    testimonials: [{
      titulo: "Ana",
      contenido: "Excelente trabajo",
      imagen: "http://cdn.example.com/ana.jpg",
      imagenes: [FIRST_SAFE_PHOTO],
    }],
  })[0];
  assert.equal(unsafeProfileWithGallery.image, null, "an unsafe profile URL must become null");
  assert.deepEqual(unsafeProfileWithGallery.images, [FIRST_SAFE_PHOTO]);

  assert.equal(
    normalizeTestimonials({
      testimonials: [{ titulo: "Ana", contenido: "Excelente trabajo", imagenes: manyPhotos }],
    })[0].images.length,
    12,
    "stored content cannot render more than 12 photos",
  );
  assert.deepEqual(normalizeTestimonials({}), []);

  const heroForm = new FormData();
  heroForm.set("section", "hero");
  heroForm.set("titulo", "Título de portada");
  heroForm.set("contenido", "Texto de portada");
  heroForm.set("image_url", "https://cdn.example.com/hero.jpg");
  const heroInput = homeContentSectionInput(heroForm);
  assert.equal(heroInput.section, "hero");
  assert.equal(homeContentSectionSchema.safeParse(heroInput).success, true);
  assert.equal(
    (heroInput.data as HomeContentSectionData).imagen,
    "https://cdn.example.com/hero.jpg",
    "the admin must persist the hero image",
  );

  const missingHeroTitle = new FormData();
  missingHeroTitle.set("section", "hero");
  missingHeroTitle.set("titulo", "");
  assert.equal(
    homeContentSectionSchema.safeParse(homeContentSectionInput(missingHeroTitle)).success,
    false,
    "the hero title is required",
  );

  console.info("Home content rating and testimonial image checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
