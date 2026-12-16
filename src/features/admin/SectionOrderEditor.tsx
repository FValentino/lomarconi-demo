"use client";

import { useState } from "react";
import { STORE_SECTION_KEYS, type StoreSectionKey } from "@/lib/store-design";

const SECTION_LABELS: Record<StoreSectionKey, string> = {
  promociones: "Promociones",
  historia: "Historia",
  destacados: "Destacados",
  proceso: "Proceso",
  galeria: "Galería",
  testimonios: "Testimonios",
  negocio: "Negocio",
  contacto: "Contacto",
};

const MOVE_BUTTON =
  "inline-flex size-9 items-center justify-center rounded-lg border border-ink/20 text-sm text-ink transition-colors hover:bg-secondary/50 disabled:cursor-not-allowed disabled:opacity-40";

// The resolved order can omit sections (older configs or direct SQL edits). The editor always
// shows every section so the owner can reorder them; visibility is still controlled by the
// show_* toggles in /admin/inicio.
function completeOrder(order: readonly StoreSectionKey[]): StoreSectionKey[] {
  const result = [...order];
  for (const key of STORE_SECTION_KEYS) {
    if (!result.includes(key)) result.push(key);
  }
  return result;
}

export function SectionOrderEditor({ initialOrder }: { initialOrder: readonly StoreSectionKey[] }) {
  const [order, setOrder] = useState<StoreSectionKey[]>(() => completeOrder(initialOrder));

  function move(index: number, offset: number) {
    const target = index + offset;
    if (target < 0 || target >= order.length) return;
    setOrder((current) => {
      const next = [...current];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  }

  return (
    <fieldset className="max-w-2xl space-y-3">
      <legend className="text-sm font-semibold text-ink">Orden de secciones</legend>
      <p className="text-sm leading-relaxed text-ink/70">
        El hero siempre va primero. Usá las flechas para ordenar el resto de la home.
      </p>
      <ol className="space-y-2">
        {order.map((key, index) => (
          <li
            key={key}
            className="flex items-center gap-2 rounded-lg border border-ink/15 bg-surface px-3 py-2"
          >
            <input type="hidden" name="layout.sectionOrder" value={key} />
            <span className="flex-1 text-sm font-medium text-ink">{SECTION_LABELS[key]}</span>
            <button
              type="button"
              onClick={() => move(index, -1)}
              disabled={index === 0}
              aria-label={`Subir ${SECTION_LABELS[key]}`}
              className={MOVE_BUTTON}
            >
              ↑
            </button>
            <button
              type="button"
              onClick={() => move(index, 1)}
              disabled={index === order.length - 1}
              aria-label={`Bajar ${SECTION_LABELS[key]}`}
              className={MOVE_BUTTON}
            >
              ↓
            </button>
          </li>
        ))}
      </ol>
    </fieldset>
  );
}
