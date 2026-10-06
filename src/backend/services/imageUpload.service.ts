import { randomUUID } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ProductService } from "@/backend/services/product.service";
import { PromotionService } from "@/backend/services/promotion.service";
import { getR2Bucket, getR2Client, publicUrlForKey } from "@/backend/storage/r2-client";
import type { ImageUploadTarget, PresignedUpload, PresignedUploadRequest } from "@/backend/types/image-upload.type";

const PRESIGN_TTL_SECONDS = 300;
const MAX_BASE_LENGTH = 60;
const PENDING_SEGMENT = "pendiente";
const ROOTS: Record<ImageUploadTarget, string> = { product: "productos", promotion: "promociones" };
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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

async function buildPrefix(target: ImageUploadTarget, ownerId: string | null, tenantId: string): Promise<string> {
  const root = ROOTS[target];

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
    if (!ROOTS[request.target]) throw new Error("Destino de imagen inválido.");

    const ownerId = request.ownerId?.trim() || null;
    if (ownerId && !UUID_PATTERN.test(ownerId)) throw new Error("Identificador de imagen inválido.");

    const extension = ALLOWED_CONTENT_TYPES[request.contentType];
    if (!extension) throw new Error("Formato no permitido. Usá JPG, PNG, WEBP, AVIF o GIF.");

    const key = `${await buildPrefix(request.target, ownerId, tenantId)}/${sanitizeFilename(request.filename, extension)}`;
    const command = new PutObjectCommand({
      Bucket: getR2Bucket(),
      Key: key,
      ContentType: request.contentType,
    });

    // Signing content-type binds the declared type to the signature, so the URL
    // cannot be reused to store a different kind of file.
    const uploadUrl = await getSignedUrl(getR2Client(), command, {
      expiresIn: PRESIGN_TTL_SECONDS,
      signableHeaders: new Set(["content-type"]),
    });

    return { uploadUrl, publicUrl: publicUrlForKey(key), key, expiresIn: PRESIGN_TTL_SECONDS };
  }
}