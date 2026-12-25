import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/features/catalogo/products";

const buttonClasses =
  "inline-flex min-h-11 items-center justify-center rounded-radius-button border border-primary px-6 text-sm font-medium transition-colors";

export function FeaturedProducts({ products, showNight }: { products: Product[]; showNight: boolean }) {
  return (
    <section id="trabajos" aria-labelledby="featured-heading" className="bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 id="featured-heading" className="text-center font-display text-4xl font-normal leading-none text-ink sm:text-5xl">
          Trabajos seleccionados
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <li key={product.id}>
              <Link href={`/trabajo/${product.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-secondary/40">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    unoptimized={typeof product.image === "string"}
                    sizes="(min-width: 1024px) 22vw, 46vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>
                <p className="mt-3 text-center font-display text-2xl leading-none text-ink">{product.name}</p>
                <p className="mt-1 text-center text-[0.68rem] uppercase tracking-[0.2em] text-ink/60">{product.category}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/trabajos" className={`${buttonClasses} bg-primary text-on-primary hover:bg-primary/85`}>
            Ver todos los trabajos
          </Link>
          {showNight ? (
            <Link href="/la-noche" className={`${buttonClasses} text-ink hover:bg-accent`}>
              La noche de las clientas
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
