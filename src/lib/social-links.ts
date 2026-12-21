import { safeHttpsUrl } from "@/backend/validation/input";
import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";

export interface SocialLink {
  label: string;
  href: string;
}

// The profile is confirmed in the Lomarconi design brief; Facebook has no default URL.
export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/lomarconi.altacostura/";

const firstNonBlank = (
  ...candidates: (string | null | undefined)[]
): string | undefined => {
  for (const candidate of candidates) {
    const trimmed = candidate?.trim();
    if (trimmed) return trimmed;
  }
  return undefined;
};

export function resolveSocialLinks(settings: BusinessSettingsDTO | null): SocialLink[] {
  const links = [
    // Undefined/old row defaults to visible (true), so stores keep their current behavior
    // until the owner toggles the network off in the admin panel.
    ...(settings?.show_instagram ?? true ? [{ label: "Instagram", href: firstNonBlank(settings?.instagram_url, INSTAGRAM_PROFILE_URL) }] : []),
    ...(settings?.show_facebook ?? true ? [{ label: "Facebook", href: firstNonBlank(settings?.facebook_url) }] : []),
  ];
  return links.filter((link): link is SocialLink => Boolean(link.href && safeHttpsUrl(link.href)));
}
