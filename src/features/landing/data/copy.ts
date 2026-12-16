export interface CtaData {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  heading: "Tu mejor versión no se compra. Se crea puntada a puntada.",
  subcopy:
    "Trabajo vestidos a medida para novias, quinceañeras y egresadas. Cada diseño nace en una entrevista y se construye con tiempo, pruebas y cuidado.",
  ctas: (waHref: string | null): CtaData[] => {
    const items: CtaData[] = [{ label: "Ver trabajos", href: "/trabajos", variant: "primary" }];
    if (waHref) {
      items.push({ label: "Pedí tu entrevista", href: waHref, variant: "secondary" });
    } else {
      items.push({ label: "Cómo trabajo", href: "/como-trabajamos", variant: "secondary" });
    }
    return items;
  },
} satisfies { heading: string; subcopy: string; ctas: (waHref: string | null) => CtaData[] };

export interface ProcessStepData {
  id: string;
  step: string;
  stepName: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStepData[] = [
  {
    id: "entrevista",
    step: "01",
    stepName: "Entrevista presencial",
    title: "Nos conocemos en persona",
    description:
      "Quiero escucharte, ver referencias y entender cómo querés sentirte. La entrevista es presencial para conocer tu idea y tu morfología.",
  },
  {
    id: "diseno",
    step: "02",
    stepName: "Diseño y ajustes",
    title: "Definimos el diseño",
    description:
      "Revisamos tus referencias, hacemos ajustes y cerramos juntas el diseño final antes de avanzar.",
  },
  {
    id: "cotizacion",
    step: "03",
    stepName: "Cotización",
    title: "Hablamos del presupuesto",
    description:
      "Con el diseño definido preparo la cotización. La forma de pago se pacta en cada caso.",
  },
  {
    id: "confeccion",
    step: "04",
    stepName: "Toma de medidas y confección",
    title: "Empiezo a darle forma",
    description:
      "Tomo tus medidas, compro los materiales y te comparto avances durante la confección.",
  },
  {
    id: "pruebas",
    step: "05",
    stepName: "Pruebas",
    title: "Ajustamos cada detalle",
    description:
      "Hacemos cinco pruebas, con unos diez días entre una y otra. Los cambios de diseño se plantean entre la primera y la segunda.",
  },
  {
    id: "entrega",
    step: "06",
    stepName: "Entrega",
    title: "Llegás con calma a tu evento",
    description:
      "La entrega se coordina entre la cuarta y la quinta prueba, con el objetivo de tenerlo listo quince días antes del evento.",
  },
];

export interface SectionCopyData {
  eyebrow?: string;
  title: string;
  lead?: string;
  body?: string[];
}

export const brandStory: SectionCopyData & { body: string[] } = {
  eyebrow: "Lorena",
  title: "Cada vestido empieza con una historia.",
  lead: "Trabajo de forma artesanal, con pocas clientas a la vez.",
  body: [
    "Estudié diseño de indumentaria y mi primera clienta fue una amiga que se casaba. Su marido tuvo la idea de regalarle el vestido. Hacerlo de forma manual me encantó, y de ese primer vestido llegaron nuevas clientas.",
    "Con el tiempo entendí que lo que más me importa es el vínculo, la confianza y que cada mujer se sienta bien con lo que lleva puesto. Desde 2013 acompaño a novias, quinceañeras y egresadas a crear ese vestido.",
  ],
};

export const featuredSection: SectionCopyData = {
  eyebrow: "Trabajos destacados",
  title: "Piezas hechas para momentos reales.",
  lead: "Cada trabajo es una referencia. El vestido final se piensa con vos.",
};

export const processSection: SectionCopyData = {
  eyebrow: "Cómo trabajo",
  title: "Un proceso acompañado, paso a paso.",
  lead: "Planificación, pruebas y comunicación para llegar con calma al evento.",
};

export const gallerySection: SectionCopyData = {
  eyebrow: "Detalles de atelier",
  title: "Texturas, pruebas y momentos del proceso.",
  lead: "Una mirada cercana al trabajo que hay detrás de cada vestido.",
};

export const testimonialsSection: SectionCopyData = {
  eyebrow: "Testimonios",
  title: "Experiencias de clientas",
};

export const businessInfoSection: SectionCopyData = {
  eyebrow: "Encuentro",
  title: "Coordinemos tu entrevista.",
};

export const finalCta = {
  heading: "Tu momento merece tiempo y dedicación.",
  subcopy:
    "Trabajo con cupos limitados para acompañar cada vestido de principio a fin. Contame qué estás imaginando y coordinamos tu entrevista.",
  cta: (waHref: string | null): CtaData | null =>
    waHref ? { label: "Pedí tu entrevista", href: waHref, variant: "primary" } : null,
} satisfies { heading: string; subcopy: string; cta: (waHref: string | null) => CtaData | null };
