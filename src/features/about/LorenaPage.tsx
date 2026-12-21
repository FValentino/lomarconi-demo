import Image from "next/image";
import Link from "next/link";
import { PrimaryButton } from "@/shared/Button";

interface LorenaPageProps {
  waHref: string | null;
}

export function LorenaPage({ waHref }: LorenaPageProps) {
  return (
    <main id="contenido" tabIndex={-1}>
      <section aria-labelledby="lorena-heading" className="pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[18rem] overflow-hidden bg-secondary sm:max-w-[22rem] lg:max-w-sm">
            <Image
              src="/demo/atelier-detail.jpg"
              alt="Detalle de una prenda en proceso. Imagen de referencia de la demo."
              fill
              priority
              sizes="(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 72vw"
              className="object-cover"
            />
            <p className="absolute inset-x-0 bottom-0 bg-primary/90 px-4 py-3 text-xs text-on-primary">
              Imagen de referencia para esta demo
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-ink/65">Soy Lorena</p>
            <h1
              id="lorena-heading"
              className="mt-3 max-w-xl font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl"
            >
              Me gusta que cada vestido se sienta tuyo.
            </h1>
            <div className="mt-7 max-w-xl space-y-5 leading-relaxed text-ink/80">
              <p>
                Estudié diseño de indumentaria. Mi primera clienta fue una amiga que se casaba: su marido tuvo la idea de regalarle el vestido. Hacerlo de forma manual me encantó, y de ese primer vestido llegaron nuevas clientas.
              </p>
              <p>
                Después restauré el vestido de novia de la mamá de una clienta. Esa experiencia me animó a trabajar de una forma más personal, con tiempo para escuchar, probar y ajustar.
              </p>
              <p>
                Desde 2013 acompaño a novias, quinceañeras y egresadas. Me dedico a esos tres momentos para poder estar presente en cada proceso, desde la primera charla hasta la entrega.
              </p>
            </div>

            <p className="mt-7 border-l-2 border-ink/25 pl-4 font-display text-2xl italic leading-snug text-ink">
              “Quiero que cada momento con tu vestido sea especial.”
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/como-trabajamos"
                className="inline-flex min-h-11 items-center border-b border-ink pb-1 text-sm font-medium text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                Conocé el proceso
              </Link>
              {waHref ? (
                <PrimaryButton href={waHref} aria-label="Pedí tu entrevista por WhatsApp">
                  Pedí tu entrevista
                </PrimaryButton>
              ) : null}
            </div>

            <p className="mt-8 border-l-2 border-ink/25 bg-secondary/60 px-4 py-3 text-sm leading-relaxed text-ink/75">
              Trabajo con cupos limitados para dedicarle tiempo real a cada vestido. Si tu evento está cerca, escribime y revisamos la fecha.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
