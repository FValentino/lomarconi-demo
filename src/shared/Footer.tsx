import Link from "next/link";
import MadeByFValentino from "@/shared/MadeByFValentino";
import { allNavItems } from "@/shared/Navbar/nav-items";
import type { PublicBusinessInfo } from "@/lib/business-info";

const linkClasses = "inline-flex min-h-11 items-center text-sm text-ink/75 hover:text-ink";
const FOOTER_HREFS = ["/trabajos", "/la-noche", "/como-trabajamos", "/lorena", "/preguntas-frecuentes", "/mi-consulta"];

export function Footer({ info, hiddenHrefs = [] }: { info: PublicBusinessInfo; hiddenHrefs?: string[] }) {
  const items = allNavItems.filter((item) => FOOTER_HREFS.includes(item.href) && !hiddenHrefs.includes(item.href));

  return (
    <footer className="mt-auto border-t border-ink/10 bg-surface">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:px-6">
        <p className="font-display text-2xl text-ink">{info.brand.displayName}</p>
        <nav aria-label="Enlaces del pie de página">
          <ul className="flex flex-wrap justify-center gap-x-5">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClasses}>{item.label}</Link>
              </li>
            ))}
            {info.socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClasses}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-xs text-ink/60">© {new Date().getFullYear()} {info.brand.displayName}.</p>
        <div className="text-xs text-ink/60"><MadeByFValentino /></div>
      </div>
    </footer>
  );
}
