import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/features/catalogo/products";

interface FeaturedProductsProps {
  products: Product[];
  showGallery?: boolean;
}

export function FeaturedProducts({ products, showGallery = false }: FeaturedProductsProps) {
  const selected = products.slice(0, 4);

  return (
    <section id="trabajos" aria-labelledby="featured-heading" className="bg-surface py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-ink/60 sm:text-xs">Trabajos seleccionados</p>
          <h2 id="featured-heading" className="mt-3 font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
            Trabajos seleccionados
          </h2>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {selected.map((product, index) => (
            <li key={product.id}>
              <Link
                href={`/trabajo/${product.id}`}
                aria-label={`Ver detalle de ${product.name}`}
                className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-secondary/40">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    priority={index < 2}
                    sizes="(min-width: 1024px) 22vw, 46vw"
                    unoptimized={typeof product.image === "string"}
                    className="object-cover transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-3 text-center">
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink/55">{product.category}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-normal leading-none tracking-[-0.02em] text-ink sm:text-3xl">
                    {product.name}
                  </h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/trabajos"
            className="inline-flex min-h-11 items-center justify-center bg-primary px-6 py-3 text-sm font-medium tracking-[0.02em] text-on-primary transition-colors duration-300 hover:bg-primary/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            Ver todos los trabajos
          </Link>
          {showGallery ? (
            <Link
              href="/la-noche"
              className="inline-flex min-h-11 items-center justify-center border border-ink/35 px-6 py-3 text-sm font-medium tracking-[0.02em] text-ink transition-colors duration-300 hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              La noche de las clientas
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
