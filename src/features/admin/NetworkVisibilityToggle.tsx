"use client";

import { useState } from "react";

export function NetworkVisibilityToggle({ label, name, defaultChecked = false, hint }: {
  label: string;
  name: string;
  defaultChecked?: boolean | null;
  hint: string;
}) {
  const [visible, setVisible] = useState(Boolean(defaultChecked));

  return (
    <div>
      <label className="flex min-h-10 items-center gap-2 text-sm font-medium text-ink">
        <input
          type="checkbox"
          name={name}
          checked={visible}
          onChange={(event) => setVisible(event.target.checked)}
          className="size-4 accent-ink"
        />
        {label}
      </label>
      {!visible && <p className="mt-1 text-xs text-ink/60">{hint}</p>}
    </div>
  );
}
