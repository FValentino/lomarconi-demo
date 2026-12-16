import "server-only";

import { headers } from "next/headers";
import { getSiteUrl } from "@/lib/site-url";

function firstHeaderValue(value: string | null): string | null {
  const first = value?.split(",")[0]?.trim();
  return first || null;
}

/**
 * Resolves the public URL of the current request so canonical, Open Graph and structured data
 * point at the tenant's own host instead of a single NEXT_PUBLIC_SITE_URL.
 */
export async function getRequestSiteUrl(): Promise<URL> {
  const requestHeaders = await headers();
  const host =
    firstHeaderValue(requestHeaders.get("host")) ??
    firstHeaderValue(requestHeaders.get("x-forwarded-host"));

  if (!host) return getSiteUrl();

  const forwardedProto = firstHeaderValue(requestHeaders.get("x-forwarded-proto"));
  const protocol =
    forwardedProto === "http" || forwardedProto === "https"
      ? forwardedProto
      : host.startsWith("localhost") || host.startsWith("127.0.0.1")
        ? "http"
        : "https";

  return new URL(`${protocol}://${host}`);
}
