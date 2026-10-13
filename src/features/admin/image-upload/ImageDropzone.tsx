"use client";

import { useRef, useState } from "react";

export function ImageDropzone({ onFiles, label, hint, multiple, disabled = false }: {
  onFiles: (files: FileList | File[]) => void;
  label: string;
  hint: string;
  multiple: boolean;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        if (!disabled && event.dataTransfer.files.length > 0) onFiles(event.dataTransfer.files);
      }}
      className={`rounded-lg border border-dashed p-4 text-center transition-colors ${
        isDragging ? "border-ink bg-secondary/40" : "border-ink/25 bg-surface"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          if (event.target.files && event.target.files.length > 0) onFiles(event.target.files);
          event.target.value = "";
        }}
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        className="min-h-11 rounded-lg border border-ink/25 px-4 text-sm font-medium text-ink hover:bg-secondary/40 disabled:opacity-50"
      >
        {label}
      </button>
      <p className="mt-2 text-xs text-ink/60">{hint}</p>
    </div>
  );
}