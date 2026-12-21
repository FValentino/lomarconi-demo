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
      tone="nude"
    >
      <ol className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
        {steps.map((step, index) => (
          <Reveal
            as="li"
            key={step.id}
            className={`mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:max-w-none ${index % 2 === 1 ? "lg:pt-8" : ""}`.trim()}
          >
            <article className="h-full border-t border-ink/20 pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-display text-4xl leading-none text-ink/30 sm:text-5xl">{step.step}</p>
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink/60">
                  {step.stepName}
                </p>
              </div>
              <div className="mt-5 overflow-hidden bg-surface/60">
                <div className="h-1 w-16 bg-accent" aria-hidden="true" />
                <div className="mx-auto aspect-[4/5] w-[82%] sm:aspect-[3/4] sm:w-[78%] lg:aspect-[4/5] lg:w-[76%]">
                  <LandingImage
                    src={step.image.src}
                    alt={step.image.alt}
                    aspect={step.image.aspect}
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <div className="pt-5">
                <h3 className="font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-ink">
                  {step.titulo}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/75 sm:text-base">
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
