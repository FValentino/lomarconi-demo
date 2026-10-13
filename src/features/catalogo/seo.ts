import type { Metadata } from "next";
import { isProductOutOfStock, type Product } from "@/features/catalogo/products";
import { getSiteUrl, resolveSiteUrl } from "@/lib/site-url";

interface ProductOffers {
  "@type": "Offer";
  url: string;
  priceCurrency: "ARS";
  price: string;
  availability: string;
}

export interface ProductJsonLd {
  "@context": "https://schema.org";
  "@type": "Product";
  "@id": string;
  name: string;
  description: string;
  image: string[];
  url: string;
  category: string;
  brand: { "@type": "Brand"; name: string };
  offers?: ProductOffers;
}

const productUrl = (slug: string): string =>
  new URL(`/catalogo/${slug}`, getSiteUrl()).toString();

const productImageUrl = (product: Product): string =>
  resolveSiteUrl(typeof product.image === "string" ? product.image : product.image.src);

// The catalog's availability values ("a-confirmar" | "por-encargo") are internal order modes,
// not schema.org ItemAvailability states, so emitting them verbatim would produce markup search
// engines reject. Stock is the only field that maps 1:1 onto Google's enum; routing it through
// the same isProductOutOfStock the UI reads keeps the visible "Sin stock" label and the
// structured data from ever disagreeing.
const offerAvailability = (product: Product): string =>
  isProductOutOfStock(product)
    ? "https://schema.org/OutOfStock"
    : "https://schema.org/InStock";

export function buildProductMetadata(product: Product, siteName: string): Metadata {
  const url = productUrl(product.id);
  const image = productImageUrl(product);

  // Nested metadata is replaced wholesale, not merged: every openGraph/twitter field the
  // storefront layout sets (siteName, locale, default image) would be dropped otherwise.
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: url },
    openGraph: {
      title: product.name,
      description: product.description,
      url,
      siteName,
      locale: "es_AR",
      type: "website",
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

export function buildProductJsonLd(product: Product, businessName: string): ProductJsonLd {
  const url = productUrl(product.id);
  const jsonLd: ProductJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    description: product.description,
    image: [productImageUrl(product)],
    url,
    category: product.category,
    brand: { "@type": "Brand", name: businessName },
  };

  // Google validates an offer on price AND priceCurrency; "Precio a consultar" has neither, and
  // a fabricated 0 would be a false claim about the product — so those ship with no offers node.
  if (typeof product.priceFrom === "number" && product.priceFrom > 0) {
    jsonLd.offers = {
      "@type": "Offer",
      url,
      priceCurrency: "ARS",
      price: String(product.priceFrom),
      availability: offerAvailability(product),
    };
  }

  return jsonLd;
}
