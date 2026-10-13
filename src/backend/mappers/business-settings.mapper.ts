import type { BusinessSettings } from "@/backend/entities/BusinessSettings";
import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";

export function mapBusinessSettingsToDTO(settings: BusinessSettings): BusinessSettingsDTO {
  return {
    id: settings.id,
    domain: settings.domain,
    is_active: settings.is_active,
    business_name: settings.business_name,
    whatsapp_number: settings.whatsapp_number,
    instagram_url: settings.instagram_url,
    show_instagram: settings.show_instagram,
    facebook_url: settings.facebook_url,
    show_facebook: settings.show_facebook,
    business_hours: settings.business_hours,
    address: settings.address,
    description: settings.description,
    updated_at: settings.updated_at,
  };
}