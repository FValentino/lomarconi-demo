import type { ReactNode } from "react";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import {
  processSection,
  processSteps,
  type ProcessStepData,
} from "@/features/landing/data/copy";

// Minimal artisan stroke icons — design D7: no icon-lib dependency, accent is decoration-only
// Keyed by step id (copy.ts) so lookup never depends on array position: reordering steps
// or adding one without an icon is a compile error, never an empty slot.
const STEP_ICONS: Record<ProcessStepData["id"], ReactNode> = {
  design: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  ),
  handmade: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M19 14c1.5-1.4 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5A5.7 5.7 0 0 0 7.5 3 5.5 5.5 0 0 0 2 8.5C2 10.8 3.5 12.6 5 14l7 7Z" />
    </svg>
  ),
  delivery: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M21 8l-9-5-9 5v8l9 5 9-5Z" />
      <path d="M3 8l9 5 9-5" />
      <path d="M12 13v8" />
    </svg>
  ),
};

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
            <article className="flex h-full flex-col rounded-radius-card bg-secondary/30 p-6">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-ink">
                {STEP_ICONS[step.id]}
              </div>
              <p className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-ink/50">
                {step.step}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                {step.description}
              </p>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}