import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Resumen" },
  { href: "/admin/productos", label: "Productos" },
  { href: "/admin/categorias", label: "Categorías" },
  { href: "/admin/promociones", label: "Promociones" },
  { href: "/admin/configuracion", label: "Negocio" },
];

export function PanelNavigation({ name }: { name: string | null }) {
  return (
    <header className="border-b border-ink/10 bg-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-4 sm:px-6">
        <Link href="/admin" className="font-display text-2xl font-semibold text-ink">Abrazo de Oso</Link>
        <nav aria-label="Administración" className="order-3 flex w-full gap-2 overflow-x-auto pb-1 sm:order-2 sm:w-auto sm:pb-0">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-ink/75 hover:bg-secondary/50 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="order-2 flex items-center gap-3 sm:order-3">
          <span className="hidden text-sm text-ink/70 md:inline">{name}</span>
          <form action={logoutAction}>
            <button type="submit" aria-label="Cerrar sesión" title="Cerrar sesión" className="min-h-10 rounded-lg border border-ink/20 px-3 text-sm font-medium text-ink hover:bg-secondary/50">
              Salir
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}