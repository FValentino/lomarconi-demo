const DEFAULT_SITE_URL = "http://localhost:3000";

export function getSiteUrl(): URL {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;
  const hasProtocol = /^https?:\/\//i.test(configuredUrl);
  const protocol = process.env.NODE_ENV === "production" ? "https" : "http";

  return new URL(hasProtocol ? configuredUrl : `${protocol}://${configuredUrl}`);
}