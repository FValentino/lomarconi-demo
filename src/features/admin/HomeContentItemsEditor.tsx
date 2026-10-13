"use client";

import { useState } from "react";
import { AdminField, AdminTextArea } from "@/features/admin/AdminComponents";
import { ImageUploader } from "@/features/admin/image-upload/ImageUploader";

export interface HomeContentItem {
  titulo: string;
  contenido: string;
  imagen: string;
}

interface EditorRow {
  key: string;
  item: HomeContentItem;
}

interface HomeContentItemsEditorProps {
  ownerId: string;
  initialItems: HomeContentItem[];
  maxItems: number;
  itemNoun: string;
  tituloLabel: string;
  contenidoLabel: string;
  /** Sections whose public rendering ignores the row image (e.g. testimonials) hide the uploader. */
  showImage: boolean;
}

const MIN_ITEMS = 1;

// Initial keys are index-based so server and client render the same markup on hydration;
// rows added later get a uuid that only exists after the first client interaction.
function buildInitialRows(items: HomeContentItem[]): EditorRow[] {
  return items.map((item, index) => ({ key: `row-${index}`, item }));
}

export function HomeContentItemsEditor({
  ownerId,
  initialItems,
  maxItems,
  itemNoun,
  tituloLabel,
  contenidoLabel,
  showImage,
}: HomeContentItemsEditorProps) {
  const [rows, setRows] = useState<EditorRow[]>(() => buildInitialRows(initialItems));

  function addItem() {
    setRows((current) => [
      ...current,
      { key: `row-${crypto.randomUUID()}`, item: { titulo: "", contenido: "", imagen: "" } },
    ]);
  }

  function removeItem(key: string) {
    setRows((current) => current.filter((row) => row.key !== key));
  }

  return (
    <div className="space-y-4">
      {rows.map((row, index) => (
        <fieldset key={row.key} className="rounded-lg border border-ink/15 p-4">
          <legend className="px-1 text-sm font-semibold text-ink">
            {itemNoun} {index + 1}
          </legend>
          <div className="space-y-3">
            <AdminField
              label={tituloLabel}
              name={`item_${row.key}_titulo`}
              defaultValue={row.item.titulo}
              required
            />
            <AdminTextArea
              label={contenidoLabel}
              name={`item_${row.key}_contenido`}
              defaultValue={row.item.contenido}
              rows={3}
            />
            {showImage ? (
              <ImageUploader
                target="home"
                ownerId={ownerId}
                multiple={false}
                legend="Imagen (opcional)"
                inputName={`item_${row.key}_imagen`}
                initialUrls={row.item.imagen ? [row.item.imagen] : []}
              />
            ) : (
              <input type="hidden" name={`item_${row.key}_imagen`} defaultValue={row.item.imagen} readOnly />
            )}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => removeItem(row.key)}
                disabled={rows.length <= MIN_ITEMS}
                className="min-h-10 rounded-lg border border-ink/20 px-3 text-sm font-medium text-ink hover:bg-secondary/50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Quitar
              </button>
            </div>
          </div>
        </fieldset>
      ))}

      <button
        type="button"
        onClick={addItem}
        disabled={rows.length >= maxItems}
        className="min-h-10 rounded-lg border border-ink/25 px-3 text-sm font-medium text-ink hover:bg-secondary/40 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Agregar {itemNoun.toLowerCase()}
      </button>
    </div>
  );
}
