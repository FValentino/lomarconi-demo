import assert from "node:assert/strict";
import Module from "node:module";
import { imageUploadInputSchema } from "@/backend/validation/input";
import { MAX_IMAGE_BYTES } from "@/backend/types/image-upload.type";

type ModuleLoad = (request: string, parent: NodeModule | null | undefined, isMain: boolean) => unknown;
const moduleWithLoad = Module as unknown as { _load: ModuleLoad };
const originalLoad = moduleWithLoad._load;
moduleWithLoad._load = function patchedLoad(request, parent, isMain) {
  if (request === "server-only") return {};
  return originalLoad.call(this, request, parent, isMain);
};

const tenantId = "11111111-1111-4111-8111-111111111111";
const otherTenantId = "22222222-2222-4222-8222-222222222222";

function baseRequest(overrides: Record<string, unknown> = {}) {
  return {
    target: "product",
    ownerId: null,
    filename: "producto.jpg",
    contentType: "image/jpeg",
    fileSize: MAX_IMAGE_BYTES,
    ...overrides,
  };
}

async function main() {
  const { buildPrefix } = await import("@/backend/services/imageUpload.service");

  // Home uploads must declare a section.
  assert.equal(
    imageUploadInputSchema.safeParse({ ...baseRequest({ target: "home", ownerId: tenantId }), section: undefined }).success,
    false,
    "home upload without section must be rejected",
  );

  // Home uploads accept only valid sections.
  for (const section of ["brandStory", "process", "testimonials", "gallery"] as const) {
    const parsed = imageUploadInputSchema.safeParse({
      ...baseRequest({ target: "home", ownerId: tenantId, section }),
    });
    assert.equal(parsed.success, true, `home upload with section=${section} must be accepted`);
  }

  assert.equal(
    imageUploadInputSchema.safeParse({ ...baseRequest({ target: "home", ownerId: tenantId, section: "invalid" }) }).success,
    false,
    "home upload with invalid section must be rejected",
  );

  // Product/promotion uploads must keep working without section.
  const pendingRoots = { product: "productos", promotion: "promociones" } as const;
  for (const target of ["product", "promotion"] as const) {
    assert.equal(
      imageUploadInputSchema.safeParse(baseRequest({ target })).success,
      true,
      `${target} upload without section must still pass`,
    );
    assert.match(
      await buildPrefix(target, null, tenantId, null),
      new RegExp(`^${pendingRoots[target]}/${tenantId}/pendiente/[a-z0-9]+$`),
      `${target} upload without owner must keep a tenant-scoped pending segment`,
    );
  }

  // Brand assets are tenant-scoped singletons: no product/promotion id, but no cross-tenant owner.
  assert.equal(
    imageUploadInputSchema.safeParse(baseRequest({ target: "brand", ownerId: tenantId })).success,
    true,
    "brand upload with the tenant as owner must pass",
  );
  assert.equal(
    imageUploadInputSchema.safeParse(baseRequest({ target: "brand" })).success,
    true,
    "brand upload without owner must pass",
  );
  assert.equal(
    await buildPrefix("brand", tenantId, tenantId, null),
    `marca/${tenantId}`,
    "brand prefix must be tenant-scoped",
  );
  assert.equal(
    await buildPrefix("brand", null, tenantId, null),
    `marca/${tenantId}`,
    "brand upload without owner must still use the tenant scope",
  );
  await assert.rejects(
    buildPrefix("brand", otherTenantId, tenantId, null),
    /no pertenecen a esta tienda/,
    "brand prefix must reject a foreign owner",
  );

  // Home prefixes must include the section-specific folder.
  assert.equal(
    await buildPrefix("home", tenantId, tenantId, "brandStory"),
    `inicio/${tenantId}/home/brandStory`,
  );
  assert.equal(
    await buildPrefix("home", tenantId, tenantId, "process"),
    `inicio/${tenantId}/home/process`,
  );
  assert.equal(
    await buildPrefix("home", tenantId, tenantId, "testimonials"),
    `inicio/${tenantId}/home/testimonials`,
  );
  assert.equal(
    await buildPrefix("home", tenantId, tenantId, "gallery"),
    `inicio/${tenantId}/home/gallery`,
  );

  await assert.rejects(
    buildPrefix("home", tenantId, tenantId, null),
    /sección de contenido de inicio es obligatoria/,
    "home prefix must require an explicit section",
  );
  await assert.rejects(
    buildPrefix("home", otherTenantId, tenantId, "gallery"),
    /contenido de inicio no pertenece a esta tienda/,
    "home prefix must reject a foreign owner",
  );

  const pending = await buildPrefix("home", null, tenantId, "gallery");
  assert.match(
    pending,
    new RegExp(`^inicio/${tenantId}/home/gallery/pendiente/[a-z0-9]+$`),
    "home upload without owner must keep tenant/section and use a pending segment",
  );

  console.info("Image upload section checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
