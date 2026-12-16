import type { Metadata } from "next";
import type { Product } from "@/features/catalogo/products";
import { getSiteUrl, resolveSiteUrl } from "@/lib/site-url";

export interface WorkJsonLd {
  "@context": "https://schema.org";
  "@type": "CreativeWork";
  "@id": string;
  name: string;
  description: string;
  image: string[];
  url: string;
  genre: string;
  creator: { "@type": "Person"; name: string };
}

const workUrl = (slug: string, siteUrl: URL): string =>
  new URL(`/trabajo/${slug}`, siteUrl).toString();

const workImageUrl = (product: Product, siteUrl: URL): string =>
  resolveSiteUrl(typeof product.image === "string" ? product.image : product.image.src, siteUrl);

export function buildWorkMetadata(
  product: Product,
  siteName: string,
  siteUrl: URL = getSiteUrl(),
): Metadata {
  const url = workUrl(product.id, siteUrl);
  const image = workImageUrl(product, siteUrl);

  // Nested metadata is replaced wholesale, not merged: every openGraph/twitter field the
  // storefront layout sets (siteName, locale, default image) is repeated here on purpose.
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} — ${product.category}`,
      description: product.description,
      url,
      siteName,
      locale: "es_AR",
      type: "article",
      images: [{ url: image, alt: product.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
      images: [image],
    },
  };
}

export function buildWorkJsonLd(
  product: Product,
  businessName: string,
  siteUrl: URL = getSiteUrl(),
): WorkJsonLd {
  const url = workUrl(product.id, siteUrl);

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: product.name,
    description: product.description,
    image: [workImageUrl(product, siteUrl)],
    url,
    genre: product.category,
    creator: { "@type": "Person", name: businessName },
  };
}
