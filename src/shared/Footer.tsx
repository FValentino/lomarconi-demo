import Link from "next/link";
import MadeByFValentino from "@/shared/MadeByFValentino";
import type { PublicBusinessInfo } from "@/lib/business-info";

const footerLinks = [
  { label: "Trabajos", href: "/trabajos" },
  { label: "La noche", href: "/la-noche" },
  { label: "Cómo trabajamos", href: "/como-trabajamos" },
  { label: "Sobre mí", href: "/lorena" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
  { label: "Mi consulta", href: "/mi-consulta" },
];

const footerLinkClasses =
  "inline-flex min-h-11 items-center text-sm text-ink/70 transition-colors hover:text-ink";

export function Footer({ info }: { info: PublicBusinessInfo }) {
  const year = new Date().getFullYear();
  const instagram = info.socialLinks.find((link) => link.label === "Instagram");
  const links = footerLinks.filter((link) => info.sections.galeria !== false || link.href !== "/la-noche");

  return (
    <footer className="mt-auto border-t border-secondary/60 bg-surface">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 text-center sm:px-6 lg:px-10">
        <p className="font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
          {info.brand.displayName}
        </p>
        <nav aria-label="Enlaces del pie de página" className="mt-6">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLinkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}
            {instagram ? (
              <li>
                <a href={instagram.href} target="_blank" rel="noopener noreferrer" className={footerLinkClasses}>
                  Instagram
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
        <div className="mt-8 flex flex-col items-center gap-2 text-xs tracking-[0.04em] text-ink/55">
          <p>© {year} {info.brand.displayName}.</p>
          <MadeByFValentino />
        </div>
      </div>
    </footer>
  );
}
