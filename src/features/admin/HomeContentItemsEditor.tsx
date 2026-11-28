"use client";

import { useState } from "react";
import { AdminField, AdminSelect, AdminTextArea } from "@/features/admin/AdminComponents";
import { ImageUploader } from "@/features/admin/image-upload/ImageUploader";
import type { HomeContentSection } from "@/backend/types/home-content.type";

export interface HomeContentItem {
  titulo: string;
  contenido: string;
  imagen: string;
  imagenes?: string[];
  puntuacion?: number;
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
  /** Home uploads need the section to build section-specific R2 folders. */
  section: HomeContentSection;
  /** Sections whose public rendering ignores the row image hide the uploader. */
  showImage?: boolean;
  /** Testimonials keep one compact card but can attach a strip of photos. */
  showImages?: boolean;
  /** Testimonials are the only section that exposes a star rating to the public. */
  showRating?: boolean;
}

const MIN_ITEMS = 1;
const MAX_PHOTOS_PER_ITEM = 12;

const RATING_OPTIONS = [
  { value: "", label: "Sin puntuación" },
  ...Array.from({ length: 5 }, (_, index) => index + 1).map((value) => ({
    value,
    label: `${value} ${value === 1 ? "estrella" : "estrellas"}`,
  })),
];

// Initial keys are index-based so server and client render the same markup on hydration;
// rows added later get a uuid that only exists after the first client interaction.
function buildInitialRows(items: HomeContentItem[]): EditorRow[] {
  return items.map((item, index) => ({ key: `row-${index}`, item }));
}

// The profile photo has its own uploader, so only gallery URLs belong in the strip.
function initialPhotos(item: HomeContentItem): string[] {
  return (item.imagenes ?? []).slice(0, MAX_PHOTOS_PER_ITEM);
}

export function HomeContentItemsEditor({
  ownerId,
  initialItems,
  maxItems,
  itemNoun,
  tituloLabel,
  contenidoLabel,
  section,
  showImage = false,
  showImages = false,
  showRating = false,
}: HomeContentItemsEditorProps) {
  const [rows, setRows] = useState<EditorRow[]>(() => buildInitialRows(initialItems));

  function addItem() {
    setRows((current) => [
      ...current,
      { key: `row-${crypto.randomUUID()}`, item: { titulo: "", contenido: "", imagen: "", imagenes: [], puntuacion: undefined } },
    ]);
  }

  function removeItem(key: string) {
    setRows((current) => current.filter((row) => row.key !== key));
  }

  return (
    <div className="space-y-4">
      {rows.map((row, index) => (
        <fieldset key={row.key} className="min-w-0 rounded-lg border border-ink/15 p-4">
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
            {showRating && (
              <AdminSelect
                label="Puntuación"
                name={`item_${row.key}_puntuacion`}
                options={RATING_OPTIONS}
                defaultValue={row.item.puntuacion ?? ""}
              />
            )}
            {showImages ? (
              <>
                <ImageUploader
                  target="home"
                  ownerId={ownerId}
                  section={section}
                  multiple={false}
                  legend="Foto de perfil (opcional)"
                  inputName={`item_${row.key}_imagen`}
                  initialUrls={row.item.imagen ? [row.item.imagen] : []}
                />
                <ImageUploader
                  target="home"
                  ownerId={ownerId}
                  section={section}
                  multiple
                  legend="Fotos del testimonio (opcional, hasta 12)"
                  inputName={`item_${row.key}_imagenes`}
                  representativeChoiceName={`item_${row.key}_representative`}
                  initialUrls={initialPhotos(row.item)}
                />
              </>
            ) : showImage ? (
              <ImageUploader
                target="home"
                ownerId={ownerId}
                section={section}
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
