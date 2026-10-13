import type { ReactNode } from "react";
import Link from "next/link";
import { AdminSubmitButton } from "@/features/admin/AdminSubmitButton";

export function AdminPageHeader({ eyebrow, title, description, action }: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-6">
      <div>
        <p className="text-xs font-semibold uppercase text-ink/60">{eyebrow}</p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-ink">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function AdminField({ label, name, defaultValue, type = "text", required = false, min, max, step, placeholder }: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <input
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        required={required}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        className="mt-1.5 min-h-11 w-full rounded-lg border border-ink/20 bg-surface px-3 text-sm text-ink placeholder:text-ink/40"
      />
    </label>
  );
}

export function AdminTextArea({ label, name, defaultValue, rows = 3, placeholder, required = false }: {
  label: string;
  name: string;
  defaultValue?: string | null;
  rows?: number;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <textarea
        name={name}
        defaultValue={defaultValue ?? ""}
        rows={rows}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-lg border border-ink/20 bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink/40"
      />
    </label>
  );
}

export function AdminCheckbox({ label, name, defaultChecked = false }: {
  label: string;
  name: string;
  defaultChecked?: boolean | null;
}) {
  return (
    <label className="flex min-h-10 items-center gap-2 text-sm font-medium text-ink">
      <input type="checkbox" name={name} defaultChecked={Boolean(defaultChecked)} className="size-4 accent-ink" />
      {label}
    </label>
  );
}

export function AdminSubmit({ label, pendingLabel = "Guardando…" }: { label: string; pendingLabel?: string }) {
  return <AdminSubmitButton pendingLabel={pendingLabel}>{label}</AdminSubmitButton>;
}

export function AdminLinkButton({ href, children, tone = "primary" }: {
  href: string;
  children: ReactNode;
  tone?: "primary" | "ghost";
}) {
  const tones = {
    primary: "bg-ink text-background hover:bg-ink/85",
    ghost: "border border-ink/20 text-ink hover:bg-secondary/40",
  };
  return (
    <Link href={href} className={`inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-medium ${tones[tone]}`}>
      {children}
    </Link>
  );
}

export function AdminNotice({ notice, error }: { notice?: string; error?: string }) {
  if (!notice && !error) return null;
  return (
    <p role={error ? "alert" : "status"} className={`mb-5 rounded-lg border px-4 py-3 text-sm ${error ? "border-red-300 bg-red-50 text-red-900" : "border-green-300 bg-green-50 text-green-900"}`}>
      {error ?? notice}
    </p>
  );
}

export function AdminSelect({ label, name, options, defaultValue, required = false }: {
  label: string;
  name: string;
  options: { value: string | number; label: string }[];
  defaultValue?: string | number;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <select name={name} defaultValue={defaultValue ?? ""} required={required} className="mt-1.5 min-h-11 w-full rounded-lg border border-ink/20 bg-surface px-3 text-sm text-ink">
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}

export function AdminPanel({ children }: { children: ReactNode }) {
  return <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">{children}</main>;
}