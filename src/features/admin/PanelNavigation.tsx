"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Resumen" },
  { href: "/admin/productos", label: "Productos" },
  { href: "/admin/categorias", label: "Categorías" },
  { href: "/admin/promociones", label: "Promociones" },
  { href: "/admin/inicio", label: "Tienda web" },
  { href: "/admin/diseno", label: "Diseño" },
  { href: "/admin/configuracion", label: "Negocio" },
];

const DRAWER_ID = "admin-panel-navigation";
const DESKTOP_QUERY = "(min-width: 64rem)";

const baseLinkClasses =
  "flex min-h-11 items-center gap-3 rounded-r-lg border-l-2 border-transparent px-3 py-2 text-sm font-medium text-ink/75 transition-colors hover:bg-secondary/50 hover:text-ink";
const activeLinkClasses = "border-accent bg-secondary/50 text-ink";

function DrawerIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      aria-hidden="true"
      className="size-5"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 6.5h16" />
          <path d="M4 12h16" />
          <path d="M4 17.5h16" />
        </>
      )}
    </svg>
  );
}

function PanelLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname() ?? "/admin";

  return (
    <nav aria-label="Administración" className="flex-1 overflow-y-auto px-3 py-3">
      <ul className="flex flex-col gap-1">
        {links.map((link) => {
          const current = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={current ? "page" : undefined}
                className={`${baseLinkClasses} ${current ? activeLinkClasses : ""}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function PanelNavigation({ name, brandName }: { name: string | null; brandName: string }) {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState<boolean | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const sync = () => setMobile(!query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="contents lg:flex lg:h-screen lg:flex-col">
      <div className="sticky top-0 z-30 flex flex-row-reverse justify-between items-center gap-3 border-b border-ink/10 bg-background px-4 py-3 lg:hidden">
        <button
          ref={toggleRef}
          type="button"
          aria-controls={DRAWER_ID}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-radius-button border border-ink/20 text-ink transition-colors hover:bg-secondary/60"
        >
          <DrawerIcon open={open} />
        </button>
        <span className="font-display text-xl font-semibold text-ink">{brandName}</span>
      </div>

      <aside
        id={DRAWER_ID}
        inert={mobile && !open ? true : undefined}
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-1 flex-col border-r border-ink/10 bg-background shadow-soft transition-transform duration-200 ease-out motion-reduce:transition-none lg:static lg:z-auto lg:w-auto lg:max-w-none lg:translate-x-0 lg:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-ink/10 px-4 py-4">
          <Link href="/admin" onClick={close} className="font-display text-2xl font-semibold text-ink">
            {brandName}
          </Link>
        </div>

        <PanelLinks onNavigate={close} />

        <div className="border-t border-ink/10 p-3">
          {name ? <p className="px-3 pb-2 text-sm text-ink/70">{name}</p> : null}
          <form action={logoutAction}>
            <button
              type="submit"
              aria-label="Cerrar sesión"
              title="Cerrar sesión"
              className="min-h-10 w-full rounded-lg border border-ink/20 px-3 text-sm font-medium text-ink hover:bg-secondary/50"
            >
              Salir
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}