import { randomUUID } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ProductService } from "@/backend/services/product.service";
import { PromotionService } from "@/backend/services/promotion.service";
import { getR2Bucket, getR2Client, publicUrlForKey } from "@/backend/storage/r2-client";
import {
  type ImageUploadTarget,
  type PresignedUpload,
  type PresignedUploadRequest,
} from "@/backend/types/image-upload.type";
import type { HomeContentSection } from "@/backend/types/home-content.type";
import { imageUploadInputSchema, parseInput } from "@/backend/validation/input";

const PRESIGN_TTL_SECONDS = 300;
const MAX_BASE_LENGTH = 60;
const PENDING_SEGMENT = "pendiente";
const ROOTS: Record<ImageUploadTarget, string> = { product: "productos", promotion: "promociones", home: "inicio", brand: "marca" };

const ALLOWED_CONTENT_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

function uniqueSegment(): string {
  return `${Date.now().toString(36)}${randomUUID().slice(0, 8)}`;
}

/** Emits only [a-z0-9._-], so no caller-supplied text can introduce extra path segments. */
function sanitizeFilename(original: string, extension: string): string {
  const base = original
    .replace(/\.[^.]*$/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_BASE_LENGTH)
    .replace(/-+$/g, "");

  return `${base || "imagen"}-${uniqueSegment()}.${extension}`;
}

export async function buildPrefix(
  target: ImageUploadTarget,
  ownerId: string | null,
  tenantId: string,
  section: HomeContentSection | null,
): Promise<string> {
  const root = ROOTS[target];

  // Brand assets are singleton per tenant: no product/promotion id to validate, only the
  // tenant boundary. The unique filename keeps every upload from overwriting the previous one.
  if (target === "brand") {
    if (ownerId && ownerId !== tenantId) {
      throw new Error("Las imágenes de marca no pertenecen a esta tienda.");
    }
    return `${root}/${tenantId}`;
  }

  // The home content row carries no per-image id, so the ownerId is the tenant id itself and
  // the object path gets a stable "home/{section}" segment under that tenant.
  if (target === "home") {
    if (ownerId && ownerId !== tenantId) {
      throw new Error("El contenido de inicio no pertenece a esta tienda.");
    }
    if (!section) {
      throw new Error("La sección de contenido de inicio es obligatoria.");
    }
    if (ownerId) return `${root}/${tenantId}/home/${section}`;
    return `${root}/${tenantId}/home/${section}/${PENDING_SEGMENT}/${uniqueSegment()}`;
  }

  if (ownerId) {
    if (target === "product") {
      const product = await ProductService.getById(ownerId, tenantId);
      if (!product) throw new Error("El producto no existe en esta tienda.");
      return `${root}/${tenantId}/${product.slug}`;
    }
    const promotion = await PromotionService.getById(ownerId, tenantId);
    if (!promotion) throw new Error("La promoción no existe en esta tienda.");
    return `${root}/${tenantId}/${promotion.id}`;
  }

  // The row is created after the upload, so neither slug nor promotion id exists
  // yet. tenant_id still scopes the object and the random segment keeps two
  // concurrent drafts from colliding.
  return `${root}/${tenantId}/${PENDING_SEGMENT}/${uniqueSegment()}`;
}

export class ImageUploadService {
  static async createPresignedUpload(
    request: PresignedUploadRequest,
    tenantId: string
  ): Promise<PresignedUpload> {
    request = parseInput(imageUploadInputSchema, request);

    const ownerId = request.ownerId?.trim() || null;
    const section = request.section ?? null;

    const extension = ALLOWED_CONTENT_TYPES[request.contentType];
    if (!extension) {
      throw new Error("Formato o tamaño de imagen no permitido.");
    }

    const key = `${await buildPrefix(request.target, ownerId, tenantId, section)}/${sanitizeFilename(request.filename, extension)}`;
    const command = new PutObjectCommand({
      Bucket: getR2Bucket(),
      Key: key,
      ContentType: request.contentType,
      ContentLength: request.fileSize,
    });

    // Binding content-length makes the storage provider reject a body larger than
    // the server-approved size, even if the client skips its own size check.
    const uploadUrl = await getSignedUrl(getR2Client(), command, {
      expiresIn: PRESIGN_TTL_SECONDS,
      signableHeaders: new Set(["content-type", "content-length"]),
    });

    return { uploadUrl, publicUrl: publicUrlForKey(key), key, expiresIn: PRESIGN_TTL_SECONDS };
  }
}