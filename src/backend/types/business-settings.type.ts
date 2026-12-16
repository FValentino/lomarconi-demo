import type { StoreDesignConfig } from "@/lib/store-design";

export interface BusinessSettingsDTO {
  id: string;
  domain: string;
  is_active: boolean;
  business_name: string;
  whatsapp_number: string | null;
  instagram_url: string | null;
  show_instagram: boolean;
  facebook_url: string | null;
  show_facebook: boolean;
  business_hours: string | null;
  address: string | null;
  description: string | null;
  show_promociones: boolean;
  show_historia: boolean;
  show_destacados: boolean;
  show_proceso: boolean;
  show_galeria: boolean;
  show_testimonios: boolean;
  show_puntuaciones: boolean;
  show_negocio: boolean;
  show_contacto: boolean;
  design_config: StoreDesignConfig;
  updated_at: Date;
}

// design_config has its own targeted update path (setDesignConfig) so the generic
// settings form can never overwrite the design by omission.
export type UpdateBusinessSettingsDTO = Omit<BusinessSettingsDTO, "id" | "updated_at" | "design_config">;

// Single source of truth for the storefront section toggles. The admin server action
// validates incoming keys against this list before persisting.
export const SECTION_VISIBILITY_KEYS = [
  "show_promociones",
  "show_historia",
  "show_destacados",
  "show_proceso",
  "show_galeria",
  "show_testimonios",
  "show_puntuaciones",
  "show_negocio",
  "show_contacto",
] as const;

export type SectionVisibilityKey = (typeof SECTION_VISIBILITY_KEYS)[number];