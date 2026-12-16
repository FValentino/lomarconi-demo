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
      <ol className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step) => (
          <Reveal as="li" key={step.id}>
            <article className="h-full border-t border-ink/20 pt-4">
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <LandingImage
                  src={step.image.src}
                  alt={step.image.alt}
                  aspect={step.image.aspect}
                  className="size-full object-cover"
                />
              </div>
              <div className="pt-5">
                <p className="text-sm font-medium text-accent">
                  Etapa {step.step} <span className="text-ink/50">/ {step.stepName}</span>
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                  {step.titulo}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/75">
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
