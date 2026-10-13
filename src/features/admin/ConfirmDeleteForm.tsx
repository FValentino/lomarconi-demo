"use client";

import type { FormEvent } from "react";

export function ConfirmDeleteForm({ action, id, label }: {
  action: (formData: FormData) => void | Promise<void>;
  id: string;
  label: string;
}) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm(`¿Eliminar ${label}? Esta acción no se puede deshacer.`)) event.preventDefault();
  }

  return (
    <form action={action} onSubmit={confirmDelete}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="min-h-10 rounded-lg px-3 text-sm font-medium text-red-800 hover:bg-red-50">Eliminar</button>
    </form>
  );
}