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
    <header
      id="site-header"
      className="sticky top-0 z-50 border-b border-ink/10 bg-background/94 backdrop-blur-sm"
    >
      <div aria-hidden="true" className="h-px w-full accent-thread" />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-radius-button focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-on-primary"
      >
        Saltar al contenido
      </a>
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-x-4 px-4 sm:px-6 lg:px-10"
      >
        <Link
          href="/"
          aria-label={brand.displayName}
          className="flex items-center gap-3 text-ink transition-colors hover:text-ink/75"
        >
          {brand.logoUrl ? (
            <Image
              src={brand.logoUrl}
              alt={brand.displayName}
              width={160}
              height={64}
              priority
              unoptimized={brand.logoUrl.startsWith("http")}
              className="h-10 w-auto max-w-40 object-contain sm:h-12 sm:max-w-48"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-10 w-28 items-center justify-center border border-ink/20 bg-surface/70 px-3 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-ink/55 sm:h-12 sm:w-36"
            >
              Logo
            </span>
          )}
        </Link>
        <div className="hidden items-center gap-3 md:flex">
          <NavLinks layout="bar" />
          {interviewHref ? (
            <a
              href={interviewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex min-h-11 items-center border border-primary bg-primary px-5 text-sm font-medium tracking-[0.01em] text-on-primary transition-colors hover:bg-primary/90"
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
