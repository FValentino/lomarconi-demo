import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductAvailabilityText } from "@/features/catalogo/products";
import { getPublicProductBySlug } from "@/features/catalogo/public-catalog";
import { DiscountedPrice, DiscountFlag } from "@/features/catalogo/DiscountedPrice";
import { AddToCartButton } from "@/features/catalogo/AddToCartButton";
import { getPublicBusinessInfo } from "@/lib/business-info";
import { buildProductJsonLd, buildProductMetadata } from "@/features/catalogo/seo";
import { JsonLd } from "@/shared/seo/JsonLd";
import { buildWaLink } from "@/shared/whatsapp";

export async function generateMetadata({ params }: PageProps<"/catalogo/[id]">): Promise<Metadata> {
  const { id } = await params;
  const [product, info] = await Promise.all([getPublicProductBySlug(id), getPublicBusinessInfo()]);
  if (!product) return { title: "Producto" };
  return buildProductMetadata(product, info.businessName);
}

export default async function ProductPage({ params }: PageProps<"/catalogo/[id]">) {
  const { id } = await params;
  const [product, info] = await Promise.all([getPublicProductBySlug(id), getPublicBusinessInfo()]);
  if (!product) notFound();

  return (
    <main id="contenido" tabIndex={-1}>
      <JsonLd data={buildProductJsonLd(product, info.businessName)} />
      <section aria-labelledby="product-heading" className="py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative">
            <Image
              src={product.image}
              alt={product.alt}
              className="w-full rounded-radius-card object-cover shadow-soft"
              style={{ aspectRatio: product.aspect }}
              unoptimized={typeof product.image === "string"}
              priority
            />
            <DiscountFlag percent={product.discountPercent} />
          </div>
          <div>
            <Link href="/catalogo" className="text-sm font-medium text-ink/70 underline underline-offset-4">
              Volver al catálogo
            </Link>
            <h1 id="product-heading" className="mt-5 font-display text-4xl font-semibold text-ink sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 leading-relaxed text-ink/80">{product.description}</p>
            <DiscountedPrice product={product} className="mt-6 text-lg font-medium text-ink" align="left" />
            <p className="mt-3 text-sm font-medium text-ink/80">{getProductAvailabilityText(product)}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={buildWaLink(product.whatsappMessage, info.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-radius-button bg-primary px-5 py-2.5 font-medium text-on-primary hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Consultar por WhatsApp
              </a>
              <AddToCartButton productId={product.id} productName={product.name} stock={product.stock} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}