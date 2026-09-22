import { PrimaryButton } from "@/shared/Button";
import { Reveal } from "@/shared/use-reveal";
import { finalCta } from "@/features/landing/data/copy";

// Warm conversion band — B8; the WhatsApp CTA links to wa.me via the whatsapp-cta helper
export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-radius-card bg-secondary/50 px-6 py-16 text-center sm:px-12 sm:py-20">
          <h2
            id="final-cta-heading"
            className="font-display text-3xl font-semibold text-ink sm:text-4xl"
          >
            {finalCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/80">{finalCta.subcopy}</p>
          <Reveal className="mt-10">
            <PrimaryButton href={finalCta.cta.href}>
              {finalCta.cta.label}
            </PrimaryButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}