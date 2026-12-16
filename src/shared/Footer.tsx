import Link from "next/link";
import MadeByFValentino from "@/shared/MadeByFValentino";
import { allNavItems } from "@/shared/Navbar/nav-items";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import type { PublicBusinessInfo } from "@/lib/business-info";

const footerLinkClasses =
  "inline-flex min-h-11 min-w-11 items-center text-ink/70 transition-colors hover:text-ink";

export function Footer({ info }: { info: PublicBusinessInfo }) {
  const generalMessage = info.brand.whatsappDefaultMessage?.trim() || waMessages.general;
  const waHref = buildWaLink(generalMessage, info.whatsappNumber);
  const year = new Date().getFullYear();
  const tagline = info.brand.tagline?.trim() || null;

  return (
    <footer className="mt-auto border-t border-ink/10 bg-secondary/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-ink">{info.brand.displayName}</p>
            {tagline ? (
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/70">{tagline}</p>
            ) : null}
            {info.brand.displayName === "Lomarconi Alta Costura" ? (
              <p className="mt-4 max-w-xs border-l border-accent pl-3 text-sm leading-relaxed text-ink/70">
                Trabajo con cupos limitados para dedicarle tiempo real a cada vestido.
              </p>
            ) : null}
          </div>

          <nav aria-label="Enlaces del pie de página">
            <p className="text-sm font-semibold text-ink">Explorá</p>
            <ul className="mt-3 space-y-2 text-sm">
              {allNavItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClasses}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-ink">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm">
              {waHref ? (
                <li>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLinkClasses}
                  >
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {info.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLinkClasses}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {info.businessHours ? <li className="text-ink/70">{info.businessHours}</li> : null}
              {info.address ? <li className="text-ink/70">{info.address}</li> : null}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 border-t border-ink/10 pt-6 text-xs text-ink/60 sm:flex-row sm:justify-between">
          <p>
            © {year} {info.brand.displayName}.
          </p>
          <MadeByFValentino />
        </div>
      </div>
    </footer>
  );
}
