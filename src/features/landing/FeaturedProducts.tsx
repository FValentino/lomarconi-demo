import Image from "next/image";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import {
  featuredProducts,
  featuredSection,
} from "@/features/landing/data/copy";
import { productImages } from "@/features/landing/images";
import type { Product } from "@/features/catalogo/products";
import { ProductCard } from "@/features/catalogo/ProductCard";

export function FeaturedProducts({
  products,
  whatsappNumber,
}: {
  products?: Product[];
  whatsappNumber: string;
}) {
  return (
    <Section
      headingId="featured-heading"
      eyebrow={featuredSection.eyebrow}
      title={featuredSection.title}
      lead={featuredSection.lead}
      align="center"
    >
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products !== undefined ? products.map((product) => (
          <Reveal as="li" key={product.id}>
            <ProductCard product={product} whatsappNumber={whatsappNumber} />
          </Reveal>
        )) : featuredProducts.map((product) => {
          const image = productImages[product.imageKey];
          return (
            <Reveal as="li" key={product.id}>
              <article className="h-full overflow-hidden rounded-radius-card bg-secondary/30 shadow-soft">
                <Image
                  src={image.src}
                  alt={image.alt}
                  className="w-full object-cover rounded"
                  style={{ aspectRatio: image.aspect }}
                />
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {product.description}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}