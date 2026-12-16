import type { MetadataRoute } from "next";
import { getRequestSiteUrl } from "@/lib/request-site-url";

export default async function robots(): Promise<MetadataRoute.Robots> {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", await getRequestSiteUrl()).toString(),
  };
}
