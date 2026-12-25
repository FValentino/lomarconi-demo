import type { ReactNode } from "react";
import Link from "next/link";
import type { PublicProcessStep } from "@/features/landing/public-home-content";

interface ProcessProps {
  steps: PublicProcessStep[];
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
  const className = "h-7 w-7 text-ink";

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

export function Process({ steps }: ProcessProps) {
  return (
    <section id="proceso" aria-labelledby="process-heading" className="bg-accent">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <h2 id="process-heading" className="text-center font-display text-3xl font-normal leading-none text-ink sm:text-4xl">
          Cómo trabajo, paso a paso
        </h2>
        <ol className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {steps.map((step, index) => (
            <li key={step.id} className="flex flex-col items-center text-center">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-on-primary">
                {index + 1}
              </span>
              <div className="mt-3">
                <StepIcon stepId={step.id} />
              </div>
              <h3 className="mt-2 font-display text-lg leading-tight text-ink sm:text-xl">{step.titulo}</h3>
              <p className="mt-1 text-xs leading-snug text-ink/70">{STEP_DETAILS[step.id] ?? step.stepName}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center">
          <Link href="/como-trabajamos" className="inline-flex min-h-11 items-center border-b border-ink text-sm font-medium text-ink">
            Ver el proceso completo →
          </Link>
        </p>
      </div>
    </section>
  );
}
