import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/features/catalogo/AddToCartButton";
import type { Product } from "@/features/catalogo/products";

interface WorkCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
  aspectClassName?: string;
}

export function ProductCard({
  product,
  priority = false,
  className = "",
  aspectClassName = "aspect-[4/5]",
}: WorkCardProps) {
  return (
    <article className={`group mx-auto flex h-full w-full max-w-[18rem] flex-col sm:max-w-[20rem] lg:max-w-[22rem] ${className}`.trim()}>
      <Link
        href={`/trabajo/${product.id}`}
        aria-label={`Ver trabajo: ${product.name}`}
        className={`relative mx-auto block w-full overflow-hidden bg-secondary/40 ${aspectClassName}`}
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 72vw"
          unoptimized={typeof product.image === "string"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3 border-t border-ink/15 pt-4">
        <div>
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink/60">{product.category}</p>
          <h3 className="mt-2 font-display text-3xl font-normal leading-none tracking-[-0.02em] text-ink sm:text-4xl">
            <Link href={`/trabajo/${product.id}`} className="decoration-ink/30 underline-offset-4 hover:underline">
              {product.name}
            </Link>
          </h3>
        </div>
        <AddToCartButton productId={product.id} productName={product.name} className="shrink-0 px-3 text-xs" />
      </div>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/75">{product.description}</p>
      <Link
        href={`/trabajo/${product.id}`}
        className="mt-4 inline-flex min-h-11 items-center border-b border-ink/35 text-sm font-medium text-ink"
      >
        Ver trabajo
      </Link>
    </article>
  );
}
