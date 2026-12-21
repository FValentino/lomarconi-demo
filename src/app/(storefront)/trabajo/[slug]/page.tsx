import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AddToCartButton } from "@/features/catalogo/AddToCartButton";
import { categorySlug } from "@/features/catalogo/categories";
import { buildWorkJsonLd, buildWorkMetadata } from "@/features/catalogo/seo";
import { getStorefrontBusiness, getStorefrontProduct } from "@/storefront/data";
import { getRequestSiteUrl } from "@/lib/request-site-url";
import { JsonLd } from "@/shared/seo/JsonLd";
import { buildWaLink, waMessages } from "@/shared/whatsapp";

interface WorkRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: WorkRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const [product, info, siteUrl] = await Promise.all([
    getStorefrontProduct(slug),
    getStorefrontBusiness(),
    getRequestSiteUrl(),
  ]);
  if (!product) return { title: "Trabajo" };
  return buildWorkMetadata(product, info.brand.displayName, siteUrl);
}

export default async function TrabajoRoute({ params }: WorkRouteProps) {
  const { slug } = await params;
  const [product, info, siteUrl] = await Promise.all([
    getStorefrontProduct(slug),
    getStorefrontBusiness(),
    getRequestSiteUrl(),
  ]);
  if (!product) notFound();

  const waHref = buildWaLink(
    product.whatsappMessage || waMessages.product(product.name),
    info.whatsappNumber,
  );
  const categoryHref = `/trabajos/${categorySlug(product.category)}`;

  return (
    <main id="contenido" tabIndex={-1}>
      <JsonLd data={buildWorkJsonLd(product, info.brand.displayName, siteUrl)} />
      <section aria-labelledby="work-heading" className="pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12">
          <div className="mx-auto w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden bg-secondary sm:aspect-[3/4] lg:aspect-[4/5]">
              <Image
                src={product.image}
                alt={product.alt}
                fill
                priority
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 72vw"
                unoptimized={typeof product.image === "string"}
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <Link href="/trabajos" className="text-sm font-medium text-ink/70 underline underline-offset-4">
              Ver todos los trabajos
            </Link>
            <p className="mt-6 text-sm font-medium text-ink/65">{product.category}</p>
            <h1 id="work-heading" className="mt-2 font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl">
              {product.name}
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-ink/80">{product.description}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center bg-primary px-6 py-3 font-medium text-on-primary hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  Quiero algo así
                </a>
              ) : null}
              <AddToCartButton productId={product.id} productName={product.name} />
            </div>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/70">
              Este trabajo es una referencia. El diseño final se define en la entrevista, según tu evento y lo que quieras transmitir.
            </p>

            <Link
              href={categoryHref}
              className="mt-7 inline-flex min-h-11 items-center border-b border-ink pb-1 text-sm font-medium text-ink hover:border-ink"
            >
              Ver más de {product.category.toLowerCase()}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
