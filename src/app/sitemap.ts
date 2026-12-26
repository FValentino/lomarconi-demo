import type { MetadataRoute } from "next";
import { getPublicProducts } from "@/features/catalogo/public-catalog";
import { WORK_CATEGORIES } from "@/features/catalogo/categories";
import { getRequestSiteUrl } from "@/lib/request-site-url";

const STATIC_ROUTES = [
  "",
  "/trabajos",
  "/como-trabajamos",
  "/lorena",
  "/la-noche",
  "/preguntas-frecuentes",
  "/mi-consulta",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getPublicProducts();
  const siteUrl = await getRequestSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    lastModified: now,
    changefreq: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = WORK_CATEGORIES.map((category) => ({
    url: new URL(`/trabajos/${category.slug}`, siteUrl).toString(),
    lastModified: now,
    changefreq: "weekly",
    priority: 0.7,
  }));

  const workRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: new URL(`/trabajo/${product.id}`, siteUrl).toString(),
    lastModified: now,
    changefreq: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...workRoutes];
}
