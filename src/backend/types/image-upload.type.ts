import type { HomeContentSection } from "@/backend/types/home-content.type";

export type ImageUploadTarget = "product" | "promotion" | "home" | "brand";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export interface PresignedUploadRequest {
  target: ImageUploadTarget;
  /** Existing product/promotion id, or the tenant id for the `home` target. Absent while creating, since the row does not exist yet. */
  ownerId?: string | null;
  /** Required for `home` uploads. Selects the section-specific R2 folder. */
  section?: HomeContentSection;
  filename: string;
  contentType: string;
  fileSize: number;
}

export interface PresignedUpload {
  uploadUrl: string;
  publicUrl: string;
  key: string;
  expiresIn: number;
}