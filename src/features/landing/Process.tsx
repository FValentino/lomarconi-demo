import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { processSection } from "@/features/landing/data/copy";
import type { PublicProcessStep } from "@/features/landing/public-home-content";

interface ProcessProps {
  steps: PublicProcessStep[];
  waHref: string | null;
}

const STEP_DETAILS: Record<string, string> = {
  entrevista: "1 hora, presencial",
  diseno: "2 a 3 encuentros",
  cotizacion: "Presupuesto a medida",
  confeccion: "Con telas seleccionadas",
  pruebas: "5 pruebas · cada 10 días",
  entrega: "Lista 15 días antes",
};

function StepIcon({ stepId }: { stepId: string }) {
  const className = "h-10 w-10 text-[#765C3C] sm:h-11 sm:w-11";

  const icons: Record<string, ReactNode> = {
    entrevista: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <path d="M16 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
        <path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M14.5 20c0-2.2 1.6-4 3.8-4 1 0 1.9.4 2.7 1" />
      </svg>
    ),
    diseno: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        <path d="m15 5 3 3" />
      </svg>
    ),
    cotizacion: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v5h5" />
        <path d="M9 13h6" />
        <path d="M9 17h4" />
      </svg>
    ),
    confeccion: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M3 7h18" />
        <path d="M6 3v4" />
        <path d="M10 3v4" />
        <path d="M14 3v4" />
        <path d="M18 3v4" />
        <path d="M5 7v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7" />
      </svg>
    ),
    pruebas: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M12 3 9 7l3 2 3-2-3-4Z" />
        <path d="m9 7-3 2 3 4 3-2" />
        <path d="m15 7 3 2-3 4-3-2" />
        <path d="M9 13v4a3 3 0 0 0 6 0v-4" />
      </svg>
    ),
    entrega: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M20 7 12 3 4 7l8 4 8-4Z" />
        <path d="m4 7 8 4v10L4 17Z" />
        <path d="m20 7-8 4v10l8-4Z" />
      </svg>
    ),
  };

  return icons[stepId] ?? icons.entrevista;
}

export function Process({ steps, waHref }: ProcessProps) {
  return (
    <Section
      id="proceso"
      headingId="process-heading"
      eyebrow={processSection.eyebrow}
      title={processSection.title}
      lead={processSection.lead}
      align="center"
      className="bg-secondary/20 !py-12 sm:!py-16 lg:!py-20 [&>div>div:last-child]:!mt-12"
    >
      <div className="relative pt-6 sm:pt-8">
        <ol className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-10">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.id} className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
              {index % 3 < 2 && index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[9.45rem] z-0 hidden h-px w-[calc(100%+2.5rem)] bg-[#B8863B]/65 lg:block"
                />
              ) : null}
              <article className="flex h-full flex-col items-center border-t border-ink/15 pt-5 text-center">
                <div className="relative inline-flex flex-col items-center">
                  <p className="font-display text-6xl font-medium leading-none text-ink sm:text-7xl">{step.step}</p>
                  <span aria-hidden="true" className="mt-1 h-0.5 w-12 bg-[#B8863B]" />
                </div>
                <div className="relative z-10 mt-4 inline-flex h-18 w-18 items-center justify-center border border-[#B8863B]/65 bg-[#F7F3EE]">
                  <StepIcon stepId={step.id} />
                </div>
                <p className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink/70">
                  {STEP_DETAILS[step.id] ?? step.stepName}
                </p>
                <h3 className="mt-3 font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-ink sm:text-[1.7rem]">
                  {step.titulo}
                </h3>
                <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-ink/90">
                  {step.contenido}
                </p>
                {index < steps.length - 1 ? (
                  <div aria-hidden="true" className="mt-5 flex items-center gap-2 lg:hidden">
                    <span className="h-px w-10 bg-[#B8863B]/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B8863B]/70" />
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-10 flex justify-center">
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center border border-ink/35 bg-ink px-6 py-3 text-sm font-medium tracking-[0.02em] text-background transition-colors duration-300 hover:bg-transparent hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            Agendar una entrevista
          </a>
        ) : (
          <Link
            href="/como-trabajamos"
            className="inline-flex min-h-11 items-center justify-center border border-ink/35 bg-ink px-6 py-3 text-sm font-medium tracking-[0.02em] text-background transition-colors duration-300 hover:bg-transparent hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            Conocer el proceso
          </Link>
        )}
      </div>
    </Section>
  );
}
