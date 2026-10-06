import type { ProductImageKey } from "@/features/landing/images";

export interface CtaData {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  // Verbatim from landing-page spec (hero heading / subcopy / CTAs)
  heading: "Amigurumis tejidos a mano que cuentan historias",
  subcopy:
    "Creaciones únicas realizadas con dedicación, paciencia y amor para acompañar momentos especiales.",
  // The WhatsApp href is a parameter, not a constant: it is resolved from business_settings per
  // request, so a module-scope link would pin every CTA to the env/placeholder number.
  ctas: (waHref: string): CtaData[] => [
    { label: "Ver catálogo", href: "/catalogo", variant: "primary" },
    { label: "Consultar por WhatsApp", href: waHref, variant: "secondary" },
  ],
} satisfies { heading: string; subcopy: string; ctas: (waHref: string) => CtaData[] };

export interface FeaturedProductData {
  id: string;
  imageKey: ProductImageKey;
  name: string;
  description: string;
}

export const featuredProducts: FeaturedProductData[] = [
  { id: "destacado-1", imageKey: "destacado-1", name: "Set personalizado Dante", description: "Un set tejido a mano con nombre personalizado, sonajero y portachupete a juego." },
  { id: "destacado-2", imageKey: "destacado-2", name: "Móvil y accesorios de bebé", description: "Accesorios tejidos a mano para acompañar los primeros momentos." },
  { id: "destacado-3", imageKey: "destacado-3", name: "Set de zorrito", description: "Un zorrito tejido a mano junto con su sonajero y accesorios a juego." },
  { id: "destacado-4", imageKey: "destacado-4", name: "Set personalizado Camila", description: "Un set tejido a mano con nombre personalizado, sonajero y portachupete a juego." },
];

export interface ProcessStepData {
  /** stable id shared with the STEP_ICONS registry in Process.tsx */
  id: "design" | "handmade" | "delivery";
  step: string;
  stepName: string;
  title: string;
  description: string;
}

// Titles verbatim from the spec; descriptions are supporting copy
export const processSteps: ProcessStepData[] = [
  { id: "design", step: "01", stepName: "Diseño", title: "Elegís tu diseño", description: "Contanos la idea: personaje, colores, tamaño y detalles." },
  { id: "handmade", step: "02", stepName: "Confección", title: "Se confecciona a mano", description: "Cada puntada se teje con dedicación, paciencia y amor." },
  { id: "delivery", step: "03", stepName: "Entrega", title: "Se entrega o envía", description: "Lo recibís listo para abrazar, estés donde estés." },
];

export interface SectionCopyData {
  eyebrow?: string;
  title: string;
  lead?: string;
  /** body paragraphs rendered under the lead; optional per section */
  body?: string[];
}

// Section headings/leads are NOT in the spec — review wording before Slice 2b
export const brandStory: SectionCopyData & { body: string[] } = {
  eyebrow: "Sobre la marca",
  title: "Nuestra historia",
  lead: "Abrazo de Oso nace con la idea de acompañar a las infancias con muñecos de apego, hechos a mano y con mucho amor.",
  body: [
    "Creamos muñecos personalizados, porque creemos en el valor de tener algo único, hecho especialmente para cada persona. Cada muñeco lleva su tiempo, dedicación y muchas puntadas, porque cada detalle importa.",
    "Nos gusta crear piezas fuera de serie, que con el tiempo, pueden convertirse en un recuerdo especial de la infancia.",
    "Tejidos a mano, punto por punto y con mucho amor.",
  ],
};

export const featuredSection: SectionCopyData = {
  eyebrow: "Destacados",
  title: "Productos destacados",
  lead: "Los favoritos que más se regalan.",
};

export const processSection: SectionCopyData = {
  eyebrow: "El proceso",
  title: "Cómo trabajamos",
  lead: "Tres pasos, todo hecho a mano.",
};

export const gallerySection: SectionCopyData = {
  eyebrow: "Galería",
  title: "Nuestros tejidos",
  lead: "Un vistazo al taller y nuestros productos.",
};

export const testimonialsSection: SectionCopyData = {
  eyebrow: "Testimonios",
  title: "Historias que nos abrazan",
};

export const businessInfoSection: SectionCopyData = {
  eyebrow: "Información del negocio",
  title: "Horarios y ubicación",
};

export const finalCta = {
  // Heading verbatim from the spec
  heading: "¿Buscás un regalo único?",
  subcopy: "Contanos la idea y lo tejemos a mano, con dedicación, paciencia y amor.",
  cta: (waHref: string): CtaData => ({
    label: "Consultar por WhatsApp",
    href: waHref,
    variant: "primary",
  }),
} satisfies { heading: string; subcopy: string; cta: (waHref: string) => CtaData };
