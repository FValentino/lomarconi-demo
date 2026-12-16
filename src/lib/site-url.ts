const DEFAULT_SITE_URL = "http://localhost:3000";

export function getSiteUrl(): URL {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;
  const hasProtocol = /^https?:\/\//i.test(configuredUrl);
  const protocol = process.env.NODE_ENV === "production" ? "https" : "http";

  return new URL(hasProtocol ? configuredUrl : `${protocol}://${configuredUrl}`);
}

// Stored image paths arrive in two shapes: an R2 public URL or a local route. The Metadata API
// resolves relative values against metadataBase, but JSON-LD has no such base, so anything
// heading into structured data goes through here first.
export function resolveSiteUrl(pathOrUrl: string, base: URL = getSiteUrl()): string {
  return /^https?:\/\//i.test(pathOrUrl)
    ? pathOrUrl
    : new URL(pathOrUrl, base).toString();
}