export type ImageUploadTarget = "product" | "promotion";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export interface PresignedUploadRequest {
  target: ImageUploadTarget;
  /** Existing product/promotion id. Absent while creating, since the row does not exist yet. */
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