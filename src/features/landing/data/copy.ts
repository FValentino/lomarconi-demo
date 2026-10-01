import { buildWaLink, waMessages } from "@/shared/whatsapp";
import type { ProductImageKey } from "@/features/landing/images";

export const heroWhatsappLink = buildWaLink(waMessages.general);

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
  ctas: [
    { label: "Ver catálogo", href: "/catalogo", variant: "primary" },
    { label: "Consultar por WhatsApp", href: heroWhatsappLink, variant: "secondary" },
  ],
} satisfies { heading: string; subcopy: string; ctas: CtaData[] };

export interface FeaturedProductData {
  /** must be an existing key of the productImages registry — compile-checked */
  id: ProductImageKey;
  name: string;
  description: string;
}

// Names verbatim from the spec; descriptions are supporting copy in the same tone
export const featuredProducts: FeaturedProductData[] = [
  { id: "amigurumis", name: "Amigurumis", description: "Personajes y ositos tejidos a mano, listos para acompañar y abrazar." },
  { id: "sonajeros", name: "Sonajeros", description: "Juguetes suaves que acompañan los sentidos de los más chicos." },
  { id: "regalos", name: "Regalos personalizados", description: "Un regalo único, tejido para esa persona que querés sorprender." },
  { id: "bebes", name: "Productos para bebés", description: "Mantas, móviles y compañeros de cuna tejidos con lana suave." },
];

export interface ProcessStepData {
  /** stable id shared with the STEP_ICONS registry in Process.tsx */
  id: "design" | "handmade" | "delivery";
  step: string;
  title: string;
  description: string;
}

// Titles verbatim from the spec; descriptions are supporting copy
export const processSteps: ProcessStepData[] = [
  { id: "design", step: "01", title: "Elegís tu diseño", description: "Contanos la idea: personaje, colores, tamaño y detalles." },
  { id: "handmade", step: "02", title: "Se confecciona a mano", description: "Cada puntada se teje con dedicación, paciencia y amor." },
  { id: "delivery", step: "03", title: "Se entrega o envía", description: "Lo recibís listo para abrazar, estés donde estés." },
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
  lead: "Un vistazo al taller y a los últimos amigurumis.",
};

export const testimonialsSection: SectionCopyData = {
  eyebrow: "Testimonios",
  title: "Historias que nos abrazan",
};

export const finalCta = {
  // Heading verbatim from the spec
  heading: "¿Buscás un regalo único?",
  subcopy: "Contanos la idea y lo tejemos a mano, con dedicación, paciencia y amor.",
  cta: { label: "Consultar por WhatsApp", href: heroWhatsappLink, variant: "primary" },
} satisfies { heading: string; subcopy: string; cta: CtaData };
