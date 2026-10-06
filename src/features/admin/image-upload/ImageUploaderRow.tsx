"use client";

// next/image cannot render blob: previews, and these are admin-only thumbnails
// whose host is only known at runtime.
/* eslint-disable @next/next/no-img-element */

import type { UploaderItem } from "@/features/admin/image-upload/useImageUploader";

const STATUS_LABEL: Record<UploaderItem["status"], string> = {
  uploading: "Subiendo",
  ready: "Lista",
  error: "Error",
};

export function ImageUploaderRow({ item, isRepresentative, canPromote, onPromote, onRemove }: {
  item: UploaderItem;
  isRepresentative: boolean;
  canPromote: boolean;
  onPromote: () => void;
  onRemove: () => void;
}) {
  return (
    <li className="flex items-center gap-3 rounded-lg border border-ink/10 bg-white p-2">
      <img
        src={item.previewUrl}
        alt=""
        aria-hidden="true"
        className="size-14 shrink-0 rounded-md bg-secondary/40 object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink">{item.label}</p>
        <p className="mt-0.5 text-xs text-ink/60">{STATUS_LABEL[item.status]}</p>
        {item.status === "uploading" ? (
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary" role="presentation">
            <div className="h-full rounded-full bg-ink transition-[width]" style={{ width: `${item.progress}%` }} />
          </div>
        ) : null}
        {item.status === "error" && item.error ? (
          <p role="alert" className="mt-1 text-xs text-red-800">{item.error}</p>
        ) : null}
      </div>
      {canPromote ? (
        <label className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink">
          <input type="radio" name="representative_choice" checked={isRepresentative} onChange={onPromote} className="size-4 accent-ink" />
          Representativa
        </label>
      ) : null}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Quitar ${item.label}`}
        className="min-h-9 shrink-0 rounded-lg border border-ink/20 px-2 text-xs font-medium text-ink hover:bg-secondary/40"
      >
        Quitar
      </button>
    </li>
  );
}