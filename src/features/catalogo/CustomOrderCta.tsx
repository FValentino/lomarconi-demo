import { PrimaryButton } from "@/shared/Button";
import { Reveal } from "@/shared/use-reveal";
import { buildWaLink, waMessages } from "@/shared/whatsapp";

// Promo band wiring the whatsapp-cta spec's customOrder template to a live
// CTA (previously defined but never rendered). h2 on purpose: CatalogHero owns
// the page's only h1. Button auto-adds target/rel for external https links.
export function CustomOrderCta() {
  return (
    <section
      aria-labelledby="custom-order-heading"
      className="pb-16 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-radius-card bg-primary/15 px-6 py-14 text-center sm:px-12 sm:py-16">
          <h2
            id="custom-order-heading"
            className="font-display text-3xl font-semibold text-ink sm:text-4xl"
          >
            ¿Buscás algo a medida?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/80">
            Contanos qué tenés en mente: elegimos juntos colores, tamaño y
            detalles, y lo tejemos especialmente para vos.
          </p>
          <Reveal className="mt-8">
            <PrimaryButton
              href={buildWaLink(waMessages.customOrder)}
              aria-label="Consultar por WhatsApp para encargar un diseño personalizado"
            >
              Encargar por WhatsApp
            </PrimaryButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}