import Link from "next/link";
import MadeByFValentino from "@/shared/MadeByFValentino";
import { allNavItems } from "@/shared/Navbar/nav-items";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import type { PublicBusinessInfo } from "@/lib/business-info";

const TAGLINE = "Amigurumis y regalos tejidos a mano, hechos con amor.";

export function Footer({ info }: { info: PublicBusinessInfo }) {
  const waHref = buildWaLink(waMessages.general, info.whatsappNumber);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-ink/10 bg-secondary/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-ink">{info.businessName}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/70">{TAGLINE}</p>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <p className="text-sm font-semibold text-ink">Tienda</p>
            <ul className="mt-3 space-y-2 text-sm">
              {allNavItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ink/70 transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-ink">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink/70 transition-colors hover:text-ink"
                >
                  WhatsApp
                </a>
              </li>
              {info.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink/70 transition-colors hover:text-ink"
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
            © {year} {info.businessName}. Tejido a mano con amor.
          </p>
          <MadeByFValentino />
        </div>
      </div>
    </footer>
  );
}
