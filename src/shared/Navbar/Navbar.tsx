import Link from "next/link";
import Image from "next/image";
import type { ResolvedBrand } from "@/lib/store-design";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { SideRail } from "./SideRail";

interface NavbarProps {
  brand: ResolvedBrand;
  showGallery?: boolean;
}

export function Navbar({ brand, showGallery = true }: NavbarProps) {
  const logoSrc = brand.logoUrl ?? "/logo.png";

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-radius-button focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-on-primary"
      >
        Saltar al contenido
      </a>
      <SideRail showGallery={showGallery} />
      <header id="site-header" className="sticky top-0 z-50 border-b border-secondary/70 bg-surface/95 backdrop-blur-sm lg:hidden">
        <div aria-hidden="true" className="h-px w-full accent-thread" />
        <nav aria-label="Navegación principal" className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-x-4 px-4 sm:px-6">
          <Link href="/" aria-label={brand.displayName} className="flex items-center gap-3 text-ink transition-colors hover:text-ink/75">
            <Image
              src={logoSrc}
              alt={brand.displayName}
              width={200}
              height={60}
              priority
              unoptimized={logoSrc.startsWith("http")}
              className="h-10 w-auto max-w-40 object-contain sm:h-12 sm:max-w-48"
            />
          </Link>
          <div className="hidden items-center gap-3 md:flex">
            <NavLinks layout="bar" showGallery={showGallery} />
          </div>
          <MobileMenu showGallery={showGallery} />
        </nav>
      </header>
    </>
  );
}
