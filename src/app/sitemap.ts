import type { MetadataRoute } from "next";
import { getPublicProducts } from "@/features/catalogo/public-catalog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getPublicProducts();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/catalogo",
    "/carrito",
    "/admin/login",
  ].map((route) => ({
    url: new URL(route, siteUrl).toString(),
    lastModified: new Date(),
    changefreq: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: new URL(`/catalogo/${product.id}`, siteUrl).toString(),
    lastModified: new Date(),
    changefreq: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
