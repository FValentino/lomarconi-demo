import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { products } from "@/features/catalogo/products";
import { ProductCard } from "@/features/catalogo/ProductCard";

// 1/2/3 columns per the catalogo spec: cards stack on mobile, pair on tablet,
// triple on desktop — nothing overflows at any viewport.
export function ProductGrid() {
  return (
    <Section
      headingId="catalogo-grid-heading"
      eyebrow="Catálogo"
      title="Todos los productos"
      lead="Elegí el tuyo: cada pieza se teje a mano y se entrega o envía a donde estés."
      align="center"
    >
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Reveal as="li" key={product.id}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}