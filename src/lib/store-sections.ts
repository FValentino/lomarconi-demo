import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";

export interface StoreSections {
  promociones: boolean;
  historia: boolean;
  destacados: boolean;
  proceso: boolean;
  galeria: boolean;
  testimonios: boolean;
  puntuaciones: boolean;
  negocio: boolean;
  contacto: boolean;
}

export const ALL_SECTIONS_VISIBLE: StoreSections = {
  promociones: true,
  historia: true,
  destacados: true,
  proceso: true,
  galeria: true,
  testimonios: true,
  puntuaciones: false,
  negocio: true,
  contacto: true,
};

// Missing flags default to visible (true), so stores that predate the columns keep their
// sections; ratings are opt-in and stay off until the owner enables them.
export function resolveStoreSections(settings: BusinessSettingsDTO | null): StoreSections {
  return {
    promociones: settings?.show_promociones ?? true,
    historia: settings?.show_historia ?? true,
    destacados: settings?.show_destacados ?? true,
    proceso: settings?.show_proceso ?? true,
    galeria: settings?.show_galeria ?? true,
    testimonios: settings?.show_testimonios ?? true,
    puntuaciones: settings?.show_puntuaciones ?? false,
    negocio: settings?.show_negocio ?? true,
    contacto: settings?.show_contacto ?? true,
  };
}
