"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { allNavItems, navItems } from "./nav-items";

interface NavLinksProps {
  /** "bar": horizontal inline list (desktop); "panel": stacked (mobile menu) */
  layout?: "bar" | "panel";
  /** invoked on link click; the mobile panel uses it to close itself */
  onNavigate?: () => void;
}

// aria-current only on exact pathname matches: hash-section links (Historia/
// Proceso) never equal a pathname and "/" only matches "/", so the ternary
// that once special-cased "/" carries no meaning anymore.
const currentLink = (href: string, pathname: string) => pathname === href;

const baseLinkClasses =
  "inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-secondary/50 hover:text-ink";
const currentLinkClasses =
  "bg-secondary/50 text-ink underline decoration-accent decoration-2 underline-offset-8";

export function NavLinks({ layout = "bar", onNavigate }: NavLinksProps) {
  const pathname = usePathname() ?? "/";
  const ulClasses =
    layout === "bar"
      ? "ml-auto hidden items-center gap-1 md:flex"
      : "flex flex-col gap-1";
  const currentHrefs = new Set(
    navItems.filter((i) => currentLink(i.href, pathname)).map((i) => i.href),
  );

  return (
    <ul className={ulClasses}>
      {allNavItems.map((item) => {
        const current = currentHrefs.has(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              className={`${baseLinkClasses} ${layout === "panel" ? "min-h-11 w-full px-4" : ""} ${current ? currentLinkClasses : ""}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
