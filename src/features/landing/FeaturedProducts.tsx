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
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => {
          const isLead = index === 0;
          return (
            <Reveal
              as="li"
              key={product.id}
              className={isLead ? "col-span-2 md:col-span-2" : undefined}
            >
              <ProductCard
                product={product}
                priority={index < 2}
                aspectClassName={isLead ? "aspect-[16/10]" : "aspect-[4/5]"}
              />
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
