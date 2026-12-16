import { INSTAGRAM_HOME_URL, type PublicBusinessInfo } from "@/lib/business-info";
import { getSiteUrl } from "@/lib/site-url";

interface OrganizationNode {
  "@type": "Organization";
  "@id": string;
  name: string;
  url: string;
  sameAs?: string[];
  address?: string;
}

interface WebSiteNode {
  "@type": "WebSite";
  "@id": string;
  name: string;
  url: string;
  publisher: { "@id": string };
}

export interface SiteJsonLd {
  "@context": "https://schema.org";
  "@graph": [OrganizationNode, WebSiteNode];
}

// No SearchAction: the catalog has no public search endpoint, so the node would promise a URL
// that 404s. Absent structured data costs nothing; a broken action costs trust.
// No openingHours either: business_hours is free-form prose, and Google parses that property as
// ISO 8601 ("Mo-Fr 09:00-18:00"), so passing it through would ship invalid markup.
export function buildSiteJsonLd(
  info: PublicBusinessInfo,
  baseUrl: URL = getSiteUrl()
): SiteJsonLd {
  const siteUrl = baseUrl.origin;
  const organizationId = `${siteUrl}/#organization`;
  // The Instagram homepage is a UI fallback, not the store's profile — claiming it as sameAs
  // would assert a link that does not exist.
  const sameAs = info.socialLinks
    .map((link) => link.href)
    .filter((href) => href !== INSTAGRAM_HOME_URL);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: info.brand.displayName,
        url: siteUrl,
        ...(info.address ? { address: info.address } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: info.brand.displayName,
        url: siteUrl,
        publisher: { "@id": organizationId },
      },
    ],
  };
}
