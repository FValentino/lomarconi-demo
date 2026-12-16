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
    <article className={`group flex h-full flex-col ${className}`.trim()}>
      <Link
        href={`/trabajo/${product.id}`}
        aria-label={`Ver trabajo: ${product.name}`}
        className={`relative block w-full overflow-hidden bg-surface ${aspectClassName}`}
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 30vw, (min-width: 768px) 33vw, 50vw"
          unoptimized={typeof product.image === "string"}
          className="object-cover"
        />
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-accent">{product.category}</p>
          <h3 className="mt-1 font-display text-2xl font-medium leading-tight text-ink">
            <Link href={`/trabajo/${product.id}`} className="decoration-ink/40 underline-offset-4 hover:underline">
              {product.name}
            </Link>
          </h3>
        </div>
        <AddToCartButton productId={product.id} productName={product.name} className="shrink-0 px-3 text-xs" />
      </div>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/75">{product.description}</p>
      <Link
        href={`/trabajo/${product.id}`}
        className="mt-3 inline-flex min-h-11 items-center border-b border-ink/40 text-sm font-medium text-ink"
      >
        Ver trabajo
      </Link>
    </article>
  );
}
