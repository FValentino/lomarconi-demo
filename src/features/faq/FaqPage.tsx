import Link from "next/link";

const FAQ_GROUPS = [
  {
    id: "el-proceso",
    title: "El proceso",
    items: [
      {
        question: "¿Cómo es el proceso para hacer mi vestido?",
        answer:
          "Empezamos con una entrevista presencial. Después definimos el diseño y sus ajustes, conversamos la cotización, tomamos medidas y confeccionamos la prenda. Durante el proceso hacemos cinco pruebas y coordinamos la entrega entre la cuarta y la quinta.",
      },
      {
        question: "¿Por qué la entrevista es presencial?",
        answer:
          "Es importante que Lorena pueda conocerte, escuchar qué querés transmitir y entender cómo acompañar tu cuerpo con el diseño. La conversación también sirve para ordenar referencias e ideas.",
      },
      {
        question: "¿Puedo llevar referencias?",
        answer:
          "Sí. Podés traer imágenes, telas o ideas que te gusten. Son un punto de partida para conversar; el diseño final se ajusta a vos.",
      },
    ],
  },
  {
    id: "tiempos-y-pruebas",
    title: "Tiempos y pruebas",
    items: [
      {
        question: "¿Cuánto tiempo antes tengo que empezar?",
        answer:
          "Lo mejor es reservar con tiempo: trabajamos con cupos limitados y el proceso incluye varias pruebas. La meta es entregar el vestido unos quince días antes del evento; la fecha concreta se conversa en la entrevista.",
      },
      {
        question: "¿Cuántas pruebas se hacen?",
        answer:
          "Se hacen cinco pruebas, normalmente con unos diez días entre una y otra. Si hay cambios de diseño, puede hacer falta más tiempo.",
      },
      {
        question: "¿Hasta cuándo puedo cambiar el diseño?",
        answer:
          "Los cambios de diseño se conversan entre la primera y la segunda prueba para cuidar el tiempo de confección y las pruebas siguientes.",
      },
    ],
  },
  {
    id: "cotizacion-y-disponibilidad",
    title: "Cotización y disponibilidad",
    items: [
      {
        question: "¿Cuánto cuesta un vestido?",
        answer:
          "La cotización se prepara una vez definido el diseño. El valor depende de lo que acordemos para tu vestido.",
      },
      {
        question: "¿Cómo se paga?",
        answer:
          "La forma de pago se conversa con cada clienta al presentar la cotización.",
      },
      {
        question: "¿Qué pasa si no hay cupos disponibles?",
        answer:
          "La disponibilidad depende de los trabajos en curso y de la fecha de tu evento. Contanos cuándo lo necesitás para revisar si podemos acompañarte.",
      },
      {
        question: "¿Hacen otros tipos de vestidos?",
        answer:
          "Me enfoco en vestidos de novia, quinceañera y egresada para dedicarle a cada proceso el tiempo que merece.",
      },
    ],
  },
] as const;

export function FaqPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <section aria-labelledby="faq-heading" className="py-12 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm font-medium text-accent">Antes de empezar</p>
            <h1 id="faq-heading" className="mt-3 font-display text-5xl font-medium leading-[1.02] text-ink sm:text-6xl">
              Preguntas frecuentes
            </h1>
            <p className="mt-5 max-w-sm leading-relaxed text-ink/75">
              Quiero que llegues a la entrevista con tranquilidad y una idea clara de cómo vamos a trabajar.
            </p>
            <Link
              href="/trabajos"
              className="mt-7 inline-flex min-h-11 items-center border-b border-ink pb-1 text-sm font-medium text-ink hover:border-accent"
            >
              Ver trabajos de referencia
            </Link>
          </div>
          <div className="space-y-10">
            {FAQ_GROUPS.map((group) => (
              <section key={group.id} aria-labelledby={`faq-${group.id}`}>
                <h2 id={`faq-${group.id}`} className="border-b border-ink/20 pb-3 font-display text-3xl text-ink">
                  {group.title}
                </h2>
                <div className="divide-y divide-ink/15">
                  {group.items.map((item) => (
                    <details key={item.question} className="group py-4">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink marker:content-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
                        {item.question}
                        <span aria-hidden="true" className="font-display text-2xl text-accent transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="max-w-2xl pb-2 pr-8 pt-2 leading-relaxed text-ink/75">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
            <p className="border-l-2 border-accent bg-secondary/60 px-5 py-4 text-sm leading-relaxed text-ink">
              El sitio usa información de demostración. La disponibilidad, la cotización y las fechas se confirman con Lorena.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
