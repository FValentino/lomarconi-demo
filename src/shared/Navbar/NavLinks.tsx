"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/features/catalogo/CartProvider";
import { allNavItems, navItems } from "./nav-items";

interface NavLinksProps {
  /** "bar": horizontal inline list (desktop); "panel": stacked (mobile menu) */
  layout?: "bar" | "panel";
  /** invoked on link click; the mobile panel uses it to close itself */
  onNavigate?: () => void;
}

const baseLinkClasses =
  "inline-flex min-h-11 min-w-11 items-center justify-center px-3 py-2 text-[0.8125rem] font-medium tracking-[0.02em] text-ink/72 transition-colors hover:text-ink";
const currentLinkClasses = "text-ink underline decoration-ink/35 decoration-1 underline-offset-8";

function isCurrentLink(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({ layout = "bar", onNavigate }: NavLinksProps) {
  const pathname = usePathname() ?? "/";
  const { count } = useCart();
  const ulClasses =
    layout === "bar"
      ? "ml-auto hidden items-center gap-0.5 lg:gap-1 md:flex"
      : "flex flex-col gap-1";
  const currentHrefs = new Set(
    navItems.filter((item) => isCurrentLink(item.href, pathname)).map((item) => item.href),
  );

  return (
    <ul className={ulClasses}>
      {allNavItems.map((item) => {
        const current = currentHrefs.has(item.href);
        return (
          <li key={`${item.label}-${item.href}`}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              aria-label={item.href === "/mi-consulta" ? `${item.label}, ${count} diseños` : undefined}
              className={`${baseLinkClasses} ${layout === "panel" ? "min-h-11 w-full px-4" : "px-2 text-xs lg:px-3 lg:text-sm"} ${current ? currentLinkClasses : ""}`}
            >
              {item.label}
              {item.href === "/mi-consulta" && count > 0 ? (
                <span className="ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[0.7rem] font-semibold text-on-primary">
                  {count > 99 ? "99+" : count}
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
