"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface ImageUploadBusyContextValue {
  isUploading: boolean;
  setIdUploading: (id: string, uploading: boolean) => void;
}

// Stable identity so consumers outside a provider keep a constant reference and effects
// that depend on setIdUploading never re-run on their own.
const IDLE: ImageUploadBusyContextValue = { isUploading: false, setIdUploading: () => {} };

const ImageUploadBusyContext = createContext<ImageUploadBusyContextValue | null>(null);

export function ImageUploadBusyProvider({ children }: { children: ReactNode }) {
  // A form can host several uploaders (e.g. logo, favicon and OG image). Tracking a Set keeps
  // one uploader finishing from clearing the busy state while another is still in flight.
  const [uploadingIds, setUploadingIds] = useState<ReadonlySet<string>>(() => new Set());

  const setIdUploading = useCallback((id: string, uploading: boolean) => {
    setUploadingIds((current) => {
      if (uploading === current.has(id)) return current;
      const next = new Set(current);
      if (uploading) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ isUploading: uploadingIds.size > 0, setIdUploading }),
    [setIdUploading, uploadingIds]
  );

  return <ImageUploadBusyContext.Provider value={value}>{children}</ImageUploadBusyContext.Provider>;
}

export function useImageUploadBusy(): ImageUploadBusyContextValue {
  return useContext(ImageUploadBusyContext) ?? IDLE;
}
