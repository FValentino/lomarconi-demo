import "server-only";

import { cache } from "react";
import { connection } from "next/server";
import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import { resolveWaNumber } from "@/shared/whatsapp";
import { lookupCurrentTenant } from "@/lib/current-tenant";
import { withTenant } from "@/backend/db/tenant-scope";
import { resolveSocialLinks, type SocialLink } from "@/lib/social-links";
import { resolveStoreSections, type StoreSections } from "@/lib/store-sections";

// The pure link-resolution rules live in social-links.ts (no server-only/react imports) so
// scripts/test-social-links.ts can exercise them from a plain node script.
export { INSTAGRAM_HOME_URL, type SocialLink } from "@/lib/social-links";

export interface PublicBusinessInfo {
  businessName: string;
  whatsappNumber: string;
  socialLinks: SocialLink[];
  businessHours: string | null;
  address: string | null;
  sections: StoreSections;
}

const DEFAULT_BUSINESS_NAME = "Abrazo de Oso";

const fallback: PublicBusinessInfo = {
  businessName: DEFAULT_BUSINESS_NAME,
  whatsappNumber: resolveWaNumber(null),
  socialLinks: resolveSocialLinks(null),
  businessHours: null,
  address: null,
  sections: resolveStoreSections(null),
};

// Deliberately zero-argument: the storefront layout and each page both need this config, and a
// keyed signature would miss the cache because callers hold different tenant ids. React.cache
// keeps it to one settings query per request.
export const getPublicBusinessInfo = cache(async (): Promise<PublicBusinessInfo> => {
  await connection();
  if (!process.env.DATABASE_URL) return fallback;

  try {
    const { tenant, reachable } = await lookupCurrentTenant();
    // An unreachable database or a host with no store serves the hardcoded fallback, the same
    // way the catalog and promotions readers degrade.
    if (!reachable || !tenant) return fallback;

    const settings = await withTenant(tenant.id, () => BusinessSettingsService.get(tenant.id));
    return {
      businessName: settings.business_name.trim() || DEFAULT_BUSINESS_NAME,
      whatsappNumber: resolveWaNumber(settings.whatsapp_number),
      socialLinks: resolveSocialLinks(settings),
      businessHours: settings.business_hours?.trim() || null,
      address: settings.address?.trim() || null,
      sections: resolveStoreSections(settings),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[business-info] settings query failed, serving fallback: ${message}`, error);
    return fallback;
  }
});