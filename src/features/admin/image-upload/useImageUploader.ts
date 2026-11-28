"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { presignImageUploadAction } from "@/app/admin/upload-actions";
import { MAX_IMAGE_BYTES, type ImageUploadTarget } from "@/backend/types/image-upload.type";
import type { HomeContentSection } from "@/backend/types/home-content.type";

export interface UploaderItem {
  id: string;
  url: string;
  label: string;
  status: "uploading" | "ready" | "error";
  progress: number;
  error: string | null;
  previewUrl: string;
}

interface UseImageUploaderOptions {
  target: ImageUploadTarget;
  ownerId?: string;
  section?: HomeContentSection;
  multiple: boolean;
  initialUrls?: string[];
  initialRepresentativeUrl?: string;
}

function fileNameFromUrl(url: string): string {
  const segment = url.split("?")[0].split("/").pop() ?? "imagen";
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function uploadWithProgress(
  uploadUrl: string,
  file: File,
  contentType: string,
  onProgress: (percent: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    // XHR instead of fetch: fetch reports no upload progress event.
    const request = new XMLHttpRequest();
    request.open("PUT", uploadUrl);
    request.setRequestHeader("Content-Type", contentType);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) resolve();
      else reject(new Error(`El almacenamiento rechazó la imagen (HTTP ${request.status}).`));
    };
    request.onerror = () => reject(new Error("No se pudo subir la imagen. Revisá la conexión."));
    request.send(file);
  });
}

export function useImageUploader({
  target,
  ownerId,
  section,
  multiple,
  initialUrls = [],
  initialRepresentativeUrl,
}: UseImageUploaderOptions) {
  const [items, setItems] = useState<UploaderItem[]>(() =>
    initialUrls.map((url, index) => ({
      id: `existing-${index}`,
      url,
      label: fileNameFromUrl(url),
      status: "ready",
      progress: 100,
      error: null,
      previewUrl: url,
    }))
  );
  const [representativeUrl, setRepresentativeUrl] = useState(() => initialRepresentativeUrl ?? initialUrls[0] ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const blobPreviews = useRef<string[]>([]);

  useEffect(
    () => () => {
      blobPreviews.current.forEach((url) => URL.revokeObjectURL(url));
      blobPreviews.current = [];
    },
    []
  );

  const patchItem = useCallback((id: string, patch: Partial<UploaderItem>) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }, []);

  const uploadOne = useCallback(
    async (file: File) => {
      const id = crypto.randomUUID();
      const previewUrl = URL.createObjectURL(file);
      blobPreviews.current = [...blobPreviews.current, previewUrl];
      const pending: UploaderItem = { id, url: "", label: file.name, status: "uploading", progress: 0, error: null, previewUrl };

      setItems((current) => (multiple ? [...current, pending] : [pending]));

      try {
        const signed = await presignImageUploadAction({
          target,
          ownerId: ownerId ?? null,
          section,
          filename: file.name,
          contentType: file.type,
          fileSize: file.size,
        });
        await uploadWithProgress(signed.uploadUrl, file, file.type, (percent) => patchItem(id, { progress: percent }));
        patchItem(id, { status: "ready", progress: 100, url: signed.publicUrl });
      } catch (error) {
        patchItem(id, { status: "error", error: error instanceof Error ? error.message : "Falló la carga." });
      }
    },
    [multiple, ownerId, patchItem, section, target]
  );

  const addFiles = useCallback(
    (files: FileList | File[]) => {
      const accepted: File[] = [];
      let rejected = 0;
      for (const file of Array.from(files)) {
        if (file.type.startsWith("image/") && file.size <= MAX_IMAGE_BYTES) accepted.push(file);
        else rejected += 1;
      }
      setMessage(
        rejected > 0 ? `Se ignoraron ${rejected} archivo(s): deben ser imágenes de hasta 8 MB.` : null
      );
      accepted.forEach((file) => void uploadOne(file));
    },
    [uploadOne]
  );

  const addUrl = useCallback(
    (rawUrl: string) => {
      const url = rawUrl.trim();
      if (!/^https:\/\//i.test(url)) {
        setMessage("La URL debe empezar con https://");
        return;
      }
      const external: UploaderItem = {
        id: crypto.randomUUID(),
        url,
        label: "URL externa",
        status: "ready",
        progress: 100,
        error: null,
        previewUrl: url,
      };
      setItems((current) => (multiple ? [...current, external] : [external]));
      setRepresentativeUrl((current) => (current === "" && multiple ? url : current));
      setMessage(null);
    },
    [multiple]
  );

  const remove = useCallback(
    (id: string) => {
      const target = items.find((item) => item.id === id);
      if (target?.previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(target.previewUrl);
        blobPreviews.current = blobPreviews.current.filter((url) => url !== target.previewUrl);
      }
      const remaining = items.filter((item) => item.id !== id);
      setItems(remaining);
      setRepresentativeUrl((current) =>
        current && remaining.some((item) => item.url === current)
          ? current
          : remaining.find((item) => item.status === "ready")?.url ?? ""
      );
    },
    [items]
  );

  const move = useCallback((id: string, direction: "up" | "down") => {
    setItems((current) => {
      const fromIndex = current.findIndex((item) => item.id === id);
      const toIndex = direction === "up" ? fromIndex - 1 : fromIndex + 1;
      if (fromIndex < 0 || toIndex < 0 || toIndex >= current.length) return current;
      const next = [...current];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }, []);

  return {
    items,
    message,
    representativeUrl,
    readyUrls: items.filter((item) => item.status === "ready" && item.url !== "").map((item) => item.url),
    addFiles,
    addUrl,
    remove,
    move,
    setRepresentativeUrl,
  };
}