"use client";

import { useState } from "react";

const HEX_PICKER = /^#[0-9a-f]{6}$/i;

export function ColorField({ label, name, defaultValue }: {
  label: string;
  name: string;
  defaultValue: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const pickerValue = HEX_PICKER.test(value) ? value : "#000000";

  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <span className="mt-1.5 flex items-center gap-2">
        <input
          type="color"
          value={pickerValue}
          onChange={(event) => setValue(event.target.value)}
          aria-label={`${label}: selector de color`}
          className="h-11 w-12 shrink-0 cursor-pointer rounded-lg border border-ink/20 bg-surface p-1"
        />
        <input
          name={name}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          spellCheck={false}
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-ink/20 bg-surface px-3 font-mono text-xs text-ink"
        />
      </span>
    </label>
  );
}
