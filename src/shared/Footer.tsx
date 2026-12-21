import Link from "next/link";
import MadeByFValentino from "@/shared/MadeByFValentino";
import { allNavItems } from "@/shared/Navbar/nav-items";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import type { PublicBusinessInfo } from "@/lib/business-info";
import { getConfirmedBusinessHours } from "@/lib/public-business-details";

const footerLinkClasses =
  "inline-flex min-h-11 min-w-11 items-center text-sm text-ink/75 transition-colors hover:text-ink";

export function Footer({ info }: { info: PublicBusinessInfo }) {
  const generalMessage = info.brand.whatsappDefaultMessage?.trim() || waMessages.general;
  const waHref = buildWaLink(generalMessage, info.whatsappNumber);
  const year = new Date().getFullYear();
  const tagline = info.brand.tagline?.trim() || null;
  const businessHours = getConfirmedBusinessHours(info.businessHours);

  return (
    <footer className="mt-auto border-t border-ink/10 bg-background">
      <div aria-hidden="true" className="h-px w-full accent-thread" />
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid gap-10 border-b border-ink/10 pb-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,1fr)]">
          <div>
            <p className="font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
              {info.brand.displayName}
            </p>
            {tagline ? (
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/75 sm:text-base">{tagline}</p>
            ) : null}
            {info.brand.displayName === "Lomarconi Alta Costura" ? (
              <p className="mt-6 max-w-sm border-l border-ink/20 pl-4 text-sm leading-relaxed text-ink/75">
                Trabajo con cupos limitados para dedicarle tiempo real a cada vestido.
              </p>
            ) : null}
          </div>

          <nav aria-label="Enlaces del pie de página">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/65">Explorar</p>
            <ul className="mt-4 space-y-1">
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
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/65">Contacto</p>
            <div className="mt-3 h-px w-12 bg-accent" aria-hidden="true" />
            <ul className="mt-4 space-y-1">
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
              {businessHours ? <li className="pt-2 text-sm text-ink/75">{businessHours}</li> : null}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 text-xs tracking-[0.04em] text-ink/60 sm:flex-row sm:justify-between">
          <p>
            © {year} {info.brand.displayName}.
          </p>
          <MadeByFValentino />
        </div>
      </div>
    </footer>
  );
}
