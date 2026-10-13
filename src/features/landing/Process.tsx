import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { processSection } from "@/features/landing/data/copy";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicProcessStep } from "@/features/landing/public-home-content";

interface ProcessProps {
  steps: PublicProcessStep[];
}

export function Process({ steps }: ProcessProps) {
  return (
    <Section
      headingId="process-heading"
      eyebrow={processSection.eyebrow}
      title={processSection.title}
      lead={processSection.lead}
      align="center"
    >
      <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <Reveal as="li" key={step.id}>
            <article className="h-full overflow-hidden rounded bg-secondary/30">
              <div className="w-full p-2 relative aspect-[3/2]">
                <LandingImage
                  src={step.image.src}
                  alt={step.image.alt}
                  aspect={step.image.aspect}
                  className="w-full object-cover rounded"
                  style={{ aspectRatio: step.image.aspect }}
                />
                <div className="absolute inset-2 bg-black/60 rounded">
                  <p className="flex h-full items-center justify-center font-display text-5xl font-semibold text-white">
                    {step.stepName}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink/80">
                  {step.step}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                  {step.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {step.contenido}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
