"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface ImageUploadBusyContextValue {
  isUploading: boolean;
  setUploading: (uploading: boolean) => void;
}

// Stable identity so consumers outside a provider keep a constant reference and effects
// that depend on setUploading never re-run on their own.
const IDLE: ImageUploadBusyContextValue = { isUploading: false, setUploading: () => {} };

const ImageUploadBusyContext = createContext<ImageUploadBusyContextValue | null>(null);

export function ImageUploadBusyProvider({ children }: { children: ReactNode }) {
  const [isUploading, setUploading] = useState(false);
  const value = useMemo(() => ({ isUploading, setUploading }), [isUploading]);
  return <ImageUploadBusyContext.Provider value={value}>{children}</ImageUploadBusyContext.Provider>;
}

export function useImageUploadBusy(): ImageUploadBusyContextValue {
  return useContext(ImageUploadBusyContext) ?? IDLE;
}
