import type { ReactNode } from "react";
import Link from "next/link";

const HOME_STEPS = [
  { id: "entrevista", title: "Nos conocemos", detail: "1 hora, presencial" },
  { id: "diseno", title: "Diseño y presupuesto", detail: "2 a 3 encuentros" },
  { id: "pruebas", title: "Confección y pruebas", detail: "5 pruebas, cada 10 días" },
  { id: "entrega", title: "Tu vestido listo", detail: "15 días antes del evento" },
] as const;

function StepIcon({ stepId }: { stepId: string }) {
  const className = "h-5 w-5 text-ink sm:h-6 sm:w-6";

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

export function Process() {
  return (
    <section id="proceso" aria-labelledby="process-heading" className="min-h-[30svh] bg-accent">
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 pb-3 pt-1 sm:px-6 lg:px-10 lg:pb-4 lg:pt-2">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="process-heading" className="font-display text-lg font-normal leading-tight tracking-[-0.02em] text-ink sm:text-xl">
            Cómo trabajo, paso a paso
          </h2>
        </div>

        <ol className="mx-auto mt-3 grid w-full max-w-5xl grid-cols-2 gap-x-3 gap-y-3 sm:mt-4 lg:grid-cols-4 lg:gap-x-6">
          {HOME_STEPS.map((step, index) => (
            <li key={step.id} className="flex items-center gap-2 text-left lg:flex-col lg:gap-1.5 lg:text-center">
              <div className="flex shrink-0 items-center gap-1.5 lg:flex-col lg:gap-1">
                <StepIcon stepId={step.id} />
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-on-primary">
                  {index + 1}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-normal leading-tight tracking-[-0.01em] text-ink sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-[10px] leading-snug text-ink/75 sm:text-[11px]">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-3 flex justify-center sm:mt-4">
          <Link
            href="/como-trabajamos"
            className="inline-flex min-h-8 items-center gap-2 text-[11px] font-medium tracking-[0.01em] text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink/70"
          >
            Ver el proceso completo
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
