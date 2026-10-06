"use server";

import { ImageUploadService } from "@/backend/services/imageUpload.service";
import type { PresignedUpload, PresignedUploadRequest } from "@/backend/types/image-upload.type";
import { withTenant } from "@/backend/db/tenant-scope";
import { requireAdmin } from "@/lib/admin-auth";
import { isAppError, toUserMessage } from "@/backend/errors/app-error";

export async function presignImageUploadAction(request: PresignedUploadRequest): Promise<PresignedUpload> {
  // tenant_id comes from the session, never from the request body. ownerId is
  // re-checked against that tenant before it reaches any object key.
  const admin = await requireAdmin();
  try {
    return await withTenant(admin.tenant_id, () =>
      ImageUploadService.createPresignedUpload(request, admin.tenant_id)
    );
  } catch (error) {
    if (!isAppError(error)) console.error("[presignImageUploadAction] upload signing failed", error);
    throw new Error(toUserMessage(error, "No se pudo preparar la carga de la imagen. Intentá de nuevo."));
  }
}