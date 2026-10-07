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
  updated_at: Date;
}

export type UpdateBusinessSettingsDTO = Omit<BusinessSettingsDTO, "id" | "updated_at">;