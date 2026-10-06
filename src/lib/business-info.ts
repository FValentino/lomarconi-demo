import "server-only";

import { cache } from "react";
import { connection } from "next/server";
import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";
import { resolveWaNumber } from "@/shared/whatsapp";
import { lookupCurrentTenant } from "@/lib/current-tenant";
import { withTenant } from "@/backend/db/tenant-scope";
import { safeHttpsUrl } from "@/backend/validation/input";

export interface SocialLink {
  label: string;
  href: string;
}

export interface PublicBusinessInfo {
  businessName: string;
  whatsappNumber: string;
  socialLinks: SocialLink[];
  businessHours: string | null;
  address: string | null;
}

// Instagram keeps the homepage link it always shipped; Facebook has no historical default, so a
// store with no configured page produces no link at all rather than an anchor that goes nowhere.
export const INSTAGRAM_HOME_URL = "https://www.instagram.com/";

const DEFAULT_BUSINESS_NAME = "Abrazo de Oso";

const firstNonBlank = (
  ...candidates: (string | null | undefined)[]
): string | undefined => {
  for (const candidate of candidates) {
    const trimmed = candidate?.trim();
    if (trimmed) return trimmed;
  }
  return undefined;
};

function resolveSocialLinks(settings: BusinessSettingsDTO | null): SocialLink[] {
  const links = [
    {
      label: "Instagram",
      href: firstNonBlank(settings?.instagram_url, INSTAGRAM_HOME_URL),
    },
    {
      label: "Facebook",
      href: firstNonBlank(settings?.facebook_url),
    },
  ];
  return links.filter((link): link is SocialLink => Boolean(link.href && safeHttpsUrl(link.href)));
}

const fallback: PublicBusinessInfo = {
  businessName: DEFAULT_BUSINESS_NAME,
  whatsappNumber: resolveWaNumber(null),
  socialLinks: resolveSocialLinks(null),
  businessHours: null,
  address: null,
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
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[business-info] settings query failed, serving fallback: ${message}`, error);
    return fallback;
  }
});