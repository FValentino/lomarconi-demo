import Link from "next/link";
import Image from "next/image";
import type { ResolvedBrand } from "@/lib/store-design";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { buildWaLink, waMessages } from "@/shared/whatsapp";

interface NavbarProps {
  brand: ResolvedBrand;
  whatsappNumber: string | null;
}

export function Navbar({ brand, whatsappNumber }: NavbarProps) {
  const interviewHref = buildWaLink(waMessages.general, whatsappNumber);

  return (
    <header id="site-header" className="sticky top-0 z-50 border-b border-ink/10 bg-background/92 backdrop-blur-md">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-radius-button focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-on-primary"
      >
        Saltar al contenido
      </a>
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          aria-label={brand.displayName}
          className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-ink/80"
        >
          {brand.logoUrl ? (
            <Image
              src={brand.logoUrl}
              alt=""
              width={80}
              height={80}
              priority
              unoptimized={brand.logoUrl.startsWith("http")}
              className="size-14 rounded-full object-cover"
            />
          ) : (
            <span>{brand.displayName}</span>
          )}
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          <NavLinks layout="bar" />
          {interviewHref ? (
            <a
              href={interviewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex min-h-11 items-center border border-primary bg-primary px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary/90"
            >
              Pedí tu entrevista
            </a>
          ) : null}
        </div>
        <MobileMenu whatsappNumber={whatsappNumber} />
      </nav>
    </header>
  );
}
