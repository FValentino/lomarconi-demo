import type { ReactNode } from "react";
import { PrimaryButton, SecondaryButton } from "@/shared/Button";
import { Reveal } from "@/shared/use-reveal";
import { finalCta } from "@/features/landing/data/copy";
import type { SocialLink } from "@/lib/business-info";
import type { PublicFinalCta } from "@/features/landing/public-home-content";

const WHATSAPP_ICON_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";

const SOCIAL_ICONS: Record<string, ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5 shrink-0">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5 shrink-0">
      <path d="M14 9V7.2c0-.8.5-1 1-1h2V3h-3a4 4 0 0 0-4 4v2H7v3h3v9h4v-9h3l1-3h-4Z" />
    </svg>
  ),
};

interface FinalCtaProps {
  waHref: string | null;
  socialLinks: SocialLink[];
  content: PublicFinalCta;
}

// Warm conversion band — B8; the WhatsApp CTA links to wa.me via the whatsapp-cta helper.
// socialLinks arrives already filtered by getPublicBusinessInfo, so a network with no
// configured URL is omitted from the row instead of rendering an empty anchor.
export function FinalCta({ waHref, socialLinks, content }: FinalCtaProps) {
  const whatsappCta = finalCta.cta(waHref);
  return (
    <section id="contacto" aria-labelledby="final-cta-heading" className="py-14 sm:py-20 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden border border-ink/10 bg-secondary/55 px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1 accent-thread" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 size-40 bg-accent/60" />
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-ink/65">Contacto</p>
              <h2
                id="final-cta-heading"
                className="mt-4 max-w-3xl font-display text-4xl font-normal leading-[0.95] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl"
              >
                {content.titulo}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">{content.contenido}</p>
              <p className="mt-6 text-sm text-ink/70">Atención con cupos limitados y respuesta personalizada.</p>
            </div>
            <Reveal className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
              {whatsappCta ? (
                <PrimaryButton href={whatsappCta.href} aria-label={whatsappCta.label}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5 shrink-0">
                    <path d={WHATSAPP_ICON_PATH} />
                  </svg>
                  {whatsappCta.label}
                </PrimaryButton>
              ) : null}
              {socialLinks.length > 0 ? (
                <div className="flex flex-col gap-3 sm:flex-row">
                  {socialLinks.map((link) => (
                    <SecondaryButton key={link.label} href={link.href} aria-label={`Visitar ${link.label}`}>
                      {SOCIAL_ICONS[link.label]}
                      {link.label}
                    </SecondaryButton>
                  ))}
                </div>
              ) : null}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}