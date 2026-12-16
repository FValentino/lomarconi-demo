"use client";

import { useEffect, useId, useState } from "react";
import { ImageDropzone } from "@/features/admin/image-upload/ImageDropzone";
import { ImageUploaderRow } from "@/features/admin/image-upload/ImageUploaderRow";
import { useImageUploader } from "@/features/admin/image-upload/useImageUploader";
import { useImageUploadBusy } from "@/features/admin/ImageUploadBusyContext";
import type { ImageUploadTarget } from "@/backend/types/image-upload.type";
import type { HomeContentSection } from "@/backend/types/home-content.type";

interface ImageUploaderProps {
  target: ImageUploadTarget;
  ownerId?: string;
  section?: HomeContentSection;
  multiple: boolean;
  legend: string;
  initialUrls?: string[];
  initialRepresentativeUrl?: string;
  /** Overrides the hidden-input name so several uploaders can coexist in one form. */
  inputName?: string;
  /** Scopes the representative radios when several multiple uploaders share a form. */
  representativeChoiceName?: string;
}

export function ImageUploader({
  target,
  ownerId,
  section,
  multiple,
  legend,
  initialUrls = [],
  initialRepresentativeUrl,
  inputName,
  representativeChoiceName = "representative_choice",
}: ImageUploaderProps) {
  const { items, message, representativeUrl, readyUrls, addFiles, addUrl, remove, move, setRepresentativeUrl } = useImageUploader({
    target,
    ownerId,
    section,
    multiple,
    initialUrls,
    initialRepresentativeUrl,
  });
  const [externalUrl, setExternalUrl] = useState("");
  const { setIdUploading } = useImageUploadBusy();
  const uploaderId = useId();

  const hasBlockingError = items.some((item) => item.status === "uploading" || item.status === "error");
  const hasUploading = items.some((item) => item.status === "uploading");

  // The submit button consumes this flag, so a product can never be created while its images
  // are still in flight (the double-submit window the owner reported). Each uploader owns a
  // slot in the shared set so forms with several uploaders keep the button disabled correctly.
  useEffect(() => {
    setIdUploading(uploaderId, hasUploading);
    return () => setIdUploading(uploaderId, false);
  }, [hasUploading, setIdUploading, uploaderId]);

  return (
    <fieldset className="min-w-0 rounded-lg border border-ink/15 p-4">
      <legend className="px-1 text-sm font-semibold text-ink">{legend}</legend>

      <ImageDropzone
        onFiles={addFiles}
        multiple={multiple}
        label={multiple ? "Elegir imágenes" : "Elegir imagen"}
        hint={multiple ? "Arrastrá varios archivos o hacé clic. JPG, PNG, WEBP, AVIF o GIF, hasta 8 MB cada una." : "Arrastrá un archivo o hacé clic. JPG, PNG, WEBP, AVIF o GIF, hasta 8 MB."}
      />

      {message ? <p role="status" className="mt-2 text-xs text-ink/70">{message}</p> : null}
      {hasBlockingError ? (
        <p role="alert" className="mt-2 text-xs text-red-800">Esperá a que terminen las cargas o quitá los archivos con error antes de guardar.</p>
      ) : null}

      {items.length > 0 ? (
        <ul className="mt-3 grid gap-2">
          {items.map((item, index) => (
            <ImageUploaderRow
              key={item.id}
              item={item}
              representativeChoiceName={representativeChoiceName}
              canPromote={multiple}
              canMoveUp={multiple && item.status === "ready" && index > 0}
              canMoveDown={multiple && item.status === "ready" && index < items.length - 1}
              isRepresentative={item.url === representativeUrl}
              onPromote={() => setRepresentativeUrl(item.url)}
              onMoveUp={() => move(item.id, "up")}
              onMoveDown={() => move(item.id, "down")}
              onRemove={() => remove(item.id)}
            />
          ))}
        </ul>
      ) : null}

      <details className="mt-3">
        <summary className="cursor-pointer text-xs font-medium text-ink/70">Usar una URL externa</summary>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            type="url"
            value={externalUrl}
            onChange={(event) => setExternalUrl(event.target.value)}
            placeholder="https://…"
            aria-label="URL de la imagen"
            className="min-h-10 min-w-0 flex-1 rounded-lg border border-ink/20 bg-surface px-3 text-sm text-ink placeholder:text-ink/40"
          />
          <button
            type="button"
            onClick={() => {
              addUrl(externalUrl);
              setExternalUrl("");
            }}
            className="min-h-10 shrink-0 rounded-lg border border-ink/25 px-3 text-sm font-medium text-ink hover:bg-secondary/40"
          >
            Agregar
          </button>
        </div>
      </details>

      {multiple ? (
        <>
          <input type="hidden" name={inputName ?? "image_urls"} value={readyUrls.join("\n")} readOnly />
          <input type="hidden" name={inputName ? `${inputName}_representative` : "image_representative_url"} value={representativeUrl} readOnly />
        </>
      ) : (
        <input type="hidden" name={inputName ?? "image_url"} value={readyUrls[0] ?? ""} readOnly />
      )}
    </fieldset>
  );
}