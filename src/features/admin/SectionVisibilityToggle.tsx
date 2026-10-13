"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { updateSectionVisibilityAction } from "@/app/admin/actions";

function StatusHint({ visible, hint }: { visible: boolean; hint?: string }) {
  const { pending } = useFormStatus();
  if (pending) return <span>Guardando…</span>;
  if (!visible) return <span>{hint ?? "Oculta: no se muestra en la tienda."}</span>;
  return <span>Se guarda automáticamente.</span>;
}

export function SectionVisibilityToggle({ sectionKey, defaultChecked, label, hint }: {
  sectionKey: string;
  defaultChecked: boolean;
  label: string;
  hint?: string;
}) {
  const [visible, setVisible] = useState(Boolean(defaultChecked));

  return (
    <form action={updateSectionVisibilityAction} className="text-right">
      <input type="hidden" name="key" value={sectionKey} />
      <label className="flex min-h-10 items-center justify-end gap-2 text-sm font-medium text-ink">
        <input
          type="checkbox"
          name="visible"
          checked={visible}
          onChange={(event) => {
            setVisible(event.target.checked);
            event.currentTarget.form?.requestSubmit();
          }}
          className="size-4 accent-ink"
        />
        {label}
      </label>
      <p className="text-xs text-ink/60">
        <StatusHint visible={visible} hint={hint} />
      </p>
    </form>
  );
}