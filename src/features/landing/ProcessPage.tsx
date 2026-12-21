import Link from "next/link";
import { PrimaryButton } from "@/shared/Button";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicProcessStep } from "@/features/landing/public-home-content";

interface ProcessPageProps {
  steps: PublicProcessStep[];
  waHref: string | null;
}

export function ProcessPage({ steps, waHref }: ProcessPageProps) {
  return (
    <main id="contenido" tabIndex={-1}>
      <section aria-labelledby="process-page-heading" className="pb-12 pt-10 sm:pb-16 sm:pt-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-medium text-ink/65">Cómo trabajo</p>
          <h1
            id="process-page-heading"
            className="mt-3 max-w-3xl font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl"
          >
            Un proceso acompañado, paso a paso.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink/75">
            Planificación, pruebas y comunicación para llegar con calma al evento. Cada etapa se conversa; los tiempos concretos se definen en la entrevista.
          </p>
        </div>
      </section>

      <section aria-labelledby="process-steps-heading" className="pb-16 sm:pb-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 id="process-steps-heading" className="sr-only">Etapas del proceso</h2>
          <ol className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {steps.map((step) => (
              <li key={step.id} className="mx-auto w-full max-w-[18rem] border-t border-ink/20 pt-4 sm:max-w-[20rem] lg:max-w-none">
                <div className="relative mx-auto aspect-[4/5] w-[82%] overflow-hidden bg-secondary sm:aspect-[3/4] sm:w-[78%] lg:aspect-[4/5] lg:w-[76%]">
                  <LandingImage
                    src={step.image.src}
                    alt={step.image.alt}
                    aspect={step.image.aspect}
                    className="size-full object-cover"
                  />
                </div>
                <div className="pt-5">
                  <p className="text-sm font-medium text-ink/65">
                    Etapa {step.step} <span className="text-ink/50">/ {step.stepName}</span>
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink">{step.titulo}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/75">{step.contenido}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="process-cta-heading" className="pb-16 sm:pb-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="bg-secondary/60 px-6 py-12 sm:px-12 sm:py-16">
            <h2 id="process-cta-heading" className="font-display text-3xl font-medium text-ink">
              ¿Querés que lo conversemos?
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink/75">
              Contame para qué evento necesitás el vestido. Revisamos fechas, cupos y por dónde empezamos.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              {waHref ? (
                <PrimaryButton href={waHref} aria-label="Pedí tu entrevista por WhatsApp">
                  Pedí tu entrevista
                </PrimaryButton>
              ) : null}
              <Link
                href="/preguntas-frecuentes"
                className="inline-flex min-h-11 items-center border-b border-ink pb-1 text-sm font-medium text-ink hover:border-ink"
              >
                Ver preguntas frecuentes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
