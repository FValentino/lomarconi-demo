/**
 * Image storage port interface.
 * This is a narrow contract that the application depends on.
 * Supabase Storage will be plugged in here in a later step.
 */
export interface ImageStorage {
  upload(file: Buffer | File | string, path: string): Promise<{ url: string }>;
  delete(urls: string[]): Promise<void>;
  getPublicUrl(path: string): string;
}

/**
 * Placeholder image storage adapter.
 * Throws explicit "not configured" errors to avoid silent failures or data loss.
 */
export class PlaceholderImageStorage implements ImageStorage {
  async upload(): Promise<{ url: string }> {
    throw new Error("Image storage is not configured. Please configure Supabase Storage.");
  }

  async delete(urls?: string[]): Promise<void> {
    void urls;
    throw new Error("Image storage is not configured. Please configure Supabase Storage.");
  }

  getPublicUrl(): string {
    throw new Error("Image storage is not configured. Please configure Supabase Storage.");
  }
}

export const imageStorage = new PlaceholderImageStorage();
