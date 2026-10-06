export type ImageUploadTarget = "product" | "promotion";

export interface PresignedUploadRequest {
  target: ImageUploadTarget;
  /** Existing product/promotion id. Absent while creating, since the row does not exist yet. */
  ownerId?: string | null;
  filename: string;
  contentType: string;
}

export interface PresignedUpload {
  uploadUrl: string;
  publicUrl: string;
  key: string;
  expiresIn: number;
}