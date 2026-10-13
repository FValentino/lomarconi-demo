"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { useImageUploadBusy } from "@/features/admin/ImageUploadBusyContext";

interface AdminSubmitButtonProps {
  children: ReactNode;
  pendingLabel: string;
  disabled?: boolean;
  className?: string;
}

const BASE_CLASS =
  "min-h-11 rounded-lg bg-ink px-4 text-sm font-medium text-background hover:bg-ink/85 disabled:cursor-not-allowed disabled:opacity-60";

export function AdminSubmitButton({ children, pendingLabel, disabled = false, className }: AdminSubmitButtonProps) {
  const { pending } = useFormStatus();
  const { isUploading } = useImageUploadBusy();

  return (
    <button type="submit" disabled={disabled || pending || isUploading} className={className ?? BASE_CLASS}>
      {pending ? pendingLabel : children}
    </button>
  );
}
