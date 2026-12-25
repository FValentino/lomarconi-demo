"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "./nav-items";

function activeFromPath(pathname: string): string {
  const match = navItems.find((item) => item.href !== "/" && !item.href.includes("#") && pathname.startsWith(item.href));
  if (match) return match.href;
  return pathname.startsWith("/trabajo") ? "/#trabajos" : "/";
}

export function SideRail({ displayName, hiddenHrefs = [] }: { displayName: string; hiddenHrefs?: string[] }) {
  const pathname = usePathname() ?? "/";
  const [section, setSection] = useState("/");

  useEffect(() => {
    if (pathname !== "/") return;
    const onScroll = () => {
      let current = "/";
      let best = -Infinity;
      for (const item of navItems) {
        const id = item.href.split("#")[1];
        const top = id ? document.getElementById(id)?.getBoundingClientRect().top : undefined;
        if (top !== undefined && top <= window.innerHeight * 0.4 && top > best) {
          best = top;
          current = item.href;
        }
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const active = pathname === "/" ? section : activeFromPath(pathname);
  const initials = displayName.slice(0, 1) + (displayName.slice(0, 2).toLowerCase() === "lo" ? "M" : "");

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-32 flex-col border-r border-secondary bg-surface lg:flex">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:text-on-primary"
      >
        Saltar al contenido
      </a>
      <Link href="/" aria-label={displayName} className="flex flex-col items-center gap-2 pt-7 text-primary">
        <span className="font-display text-4xl leading-none tracking-[0.04em]">{initials}</span>
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
      </Link>
      <nav aria-label="Secciones" className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto py-4">
        <ol>
          {navItems.filter((item) => !hiddenHrefs.includes(item.href)).map((item, index) => {
            const current = item.href === active;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "true" : undefined}
                  className={`block border-l-2 py-2 pl-4 pr-2 transition-colors hover:text-primary ${current ? "border-primary text-primary" : "border-secondary text-ink/65"}`}
                >
                  <span className="block text-[0.65rem] tracking-[0.14em] opacity-70">{String(index + 1).padStart(2, "0")}</span>
                  <span className="block text-xs font-medium leading-tight">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
      <p className="px-4 pb-6 text-[0.65rem] uppercase leading-relaxed tracking-[0.14em] text-ink/60">Alta costura</p>
    </aside>
  );
}
