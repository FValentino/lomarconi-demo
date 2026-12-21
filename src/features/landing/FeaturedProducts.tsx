import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { featuredSection } from "@/features/landing/data/copy";
import type { Product } from "@/features/catalogo/products";
import { ProductCard } from "@/features/catalogo/ProductCard";

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <Section
      headingId="featured-heading"
      eyebrow={featuredSection.eyebrow}
      title={featuredSection.title}
      lead={featuredSection.lead}
      align="center"
    >
      <div className="mx-auto mb-10 h-px w-24 accent-thread sm:mb-14" aria-hidden="true" />
      <ul className="mx-auto grid w-full max-w-md grid-cols-1 gap-x-6 gap-y-10 sm:max-w-none sm:grid-cols-2 lg:max-w-5xl lg:gap-x-10 lg:gap-y-12">
        {products.map((product, index) => {
          const isLead = index === 0;
          return (
            <Reveal
              as="li"
              key={product.id}
              className={isLead ? "lg:col-span-1" : "lg:col-span-1"}
            >
              <ProductCard
                product={product}
                priority={index < 2}
                aspectClassName={isLead ? "aspect-[4/5] sm:aspect-[4/5]" : "aspect-[4/5]"}
              />
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
