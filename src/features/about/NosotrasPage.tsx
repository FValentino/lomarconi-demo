import Image from "next/image";
import Link from "next/link";

export function NosotrasPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <section aria-labelledby="about-heading" className="pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[18rem] overflow-hidden bg-secondary sm:max-w-[22rem] lg:max-w-sm">
            <Image
              src="/demo/atelier-detail.jpg"
              alt="Fotografía de referencia de un vestido claro. La imagen no retrata a Lorena."
              fill
              priority
              sizes="(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 72vw"
              className="object-cover"
            />
            <p className="absolute bottom-0 inset-x-0 bg-black/55 px-4 py-3 text-xs text-on-primary">
              Imagen de referencia para esta demo
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-ink/65">Un oficio hecho de encuentros</p>
            <h1 id="about-heading" className="mt-3 max-w-xl font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl">
              Soy Lorena. Me gusta que cada vestido se sienta tuyo.
            </h1>
            <div className="mt-7 max-w-xl space-y-5 leading-relaxed text-ink/80">
              <p>
                Estudié diseño de indumentaria. Mi primera clienta fue una amiga que se casaba: su marido tuvo la idea de regalarle el vestido. Hacerlo de forma manual me encantó, y de ese primer vestido llegaron nuevas clientas.
              </p>
              <p>
                También restauré el vestido de novia de la mamá de una clienta. Esa experiencia me animó a trabajar de una forma más personal, con tiempo para escuchar, probar y ajustar.
              </p>
              <p>
                Desde 2013 acompaño a novias, quinceañeras y egresadas. Me dedico a esos tres momentos para poder estar presente en cada proceso, desde la primera charla hasta la entrega.
              </p>
            </div>
            <p className="mt-7 border-l-2 border-ink/25 pl-4 font-display text-2xl italic leading-snug text-ink">
              “Quiero que cada momento con tu vestido sea especial.”
            </p>
            <Link
              href="/preguntas-frecuentes"
              className="mt-8 inline-flex min-h-11 items-center border-b border-ink pb-1 text-sm font-medium text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Conocé cómo trabajamos
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
