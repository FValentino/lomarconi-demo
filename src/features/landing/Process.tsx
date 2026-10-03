import Image from "next/image";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { howWeWorkImages } from "@/features/landing/images";
import {
  processSection,
  processSteps,
} from "@/features/landing/data/copy";

export function Process() {
  return (
    <Section
      headingId="process-heading"
      eyebrow={processSection.eyebrow}
      title={processSection.title}
      lead={processSection.lead}
      align="center"
    >
      <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {processSteps.map((step) => (
          <Reveal as="li" key={step.id}>
            <article className="h-full overflow-hidden rounded bg-secondary/30">
              <div className="w-full p-2 relative aspect-[3/2]">
                <Image
                  src={howWeWorkImages[step.id].src}
                  alt={howWeWorkImages[step.id].alt}
                  className="w-full object-cover rounded"
                  style={{ aspectRatio: howWeWorkImages[step.id].aspect }}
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
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {step.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}