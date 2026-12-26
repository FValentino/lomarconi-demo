"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "./nav-items";

function isCurrentLink(href: string, pathname: string): boolean {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SideRail({ showGallery = true }: { showGallery?: boolean }) {
  const pathname = usePathname() ?? "/";
  const visibleItems = navItems.filter((item) => showGallery || item.href !== "/la-noche");

  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:flex lg:w-32 lg:flex-col lg:border-r lg:border-secondary lg:bg-surface">
      <div className="flex h-28 items-center justify-center border-b border-secondary/70">
        <Link href="/" aria-label="Lo marconi inicio" className="font-display text-3xl tracking-[-0.02em] text-primary">
          LM
        </Link>
      </div>
      <nav aria-label="Navegación principal" className="flex flex-1 items-center justify-center px-4 py-8">
        <ul className="flex flex-col gap-5">
          {visibleItems.map((item, index) => {
            const current = isCurrentLink(item.href, pathname);
            return (
              <li key={`${item.label}-${item.href}`}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`group flex items-start gap-3 border-l pl-3 text-[0.68rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                    current ? "border-primary text-primary" : "border-transparent text-ink/55 hover:text-ink"
                  }`}
                >
                  <span className={`tabular-nums ${current ? "text-primary/70" : "text-ink/35 group-hover:text-ink/60"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-snug">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="px-4 pb-8 text-center">
        <p className="text-[0.58rem] font-medium uppercase tracking-[0.28em] text-ink/45">Alta costura</p>
      </div>
    </aside>
  );
}
