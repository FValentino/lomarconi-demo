export type ImageUploadTarget = "product" | "promotion" | "home";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export interface PresignedUploadRequest {
  target: ImageUploadTarget;
  /** Existing product/promotion id, or the tenant id for the `home` target. Absent while creating, since the row does not exist yet. */
  ownerId?: string | null;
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