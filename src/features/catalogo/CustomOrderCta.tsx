import { PrimaryButton } from "@/shared/Button";
import { Reveal } from "@/shared/use-reveal";

export function CustomOrderCta({ waHref }: { waHref: string | null }) {
  if (!waHref) return null;
  return (
    <section aria-labelledby="custom-order-heading" className="pb-16 sm:pb-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-radius-card bg-primary/15 px-6 py-14 text-center sm:px-12 sm:py-16">
          <h2 id="custom-order-heading" className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            ¿Tenés una idea distinta?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/80">
            Contame qué te gustaría llevar. Podemos conversar referencias, telas y detalles en una entrevista.
          </p>
          <Reveal className="mt-8">
            <PrimaryButton href={waHref} aria-label="Consultar por WhatsApp para encargar un diseño personalizado">
              Quiero mi entrevista
            </PrimaryButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}