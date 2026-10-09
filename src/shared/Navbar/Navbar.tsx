import Link from "next/link";
import Image from "next/image";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";

// Static shell stays on the server (zero hydration risk); only NavLinks
// (pathname) and MobileMenu (toggle) run as client islands.
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-background/85 backdrop-blur-md">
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
          className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-ink/80"
        >
          <Image
            src="/logo.jpg"
            alt=""
            width={80}
            height={80}
            priority
            className="size-15 rounded-full object-cover"
          />
        </Link>
        <NavLinks layout="bar" />
        <MobileMenu />
      </nav>
    </header>
  );
}
