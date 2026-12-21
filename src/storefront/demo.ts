import { resolveBrand, resolveStoreDesign } from "@/lib/store-design";
import { ALL_SECTIONS_VISIBLE } from "@/lib/store-sections";
import type { PublicBusinessInfo } from "@/lib/business-info";
import type { PublicHomeContent } from "@/features/landing/public-home-content";
import type { Product, ProductGalleryImage } from "@/features/catalogo/products";

export const isStorefrontDemoMode =
  process.env.NEXT_PUBLIC_STOREFRONT_DEMO === "true" ||
  (process.env.NODE_ENV === "development" && !process.env.DATABASE_URL);

// Demo WhatsApp number (placeholder) so interview CTAs are visible in demo mode.
// Replace with Lorena's real number before publishing.
const DEMO_WHATSAPP_NUMBER = "5491100000000";

const demoGalleryImages: Record<string, ProductGalleryImage> = {
  bruma: {
    src: "/images/WhatsApp Image 2026-12-16 at 11.05.07 AM.jpeg",
    alt: "Novia con vestido claro y bordado floral.",
    aspect: "4 / 5",
  },
  alba: {
    src: "/images/WhatsApp Image 2026-12-16 at 11.05.07 AM(4).jpeg",
    alt: "Vestido claro de corte de gala con detalles luminosos.",
    aspect: "4 / 5",
  },
  cielo: {
    src: "/images/WhatsApp Image 2026-12-16 at 11.05.07 AM(1).jpeg",
    alt: "Vestido claro con falda amplia en un escenario nocturno.",
    aspect: "4 / 5",
  },
  luz: {
    src: "/images/WhatsApp Image 2026-12-16 at 11.05.07 AM(2).jpeg",
    alt: "Vestido claro con detalles brillantes frente a luces urbanas.",
    aspect: "4 / 5",
  },
  noche: {
    src: "/images/WhatsApp Image 2026-12-16 at 11.05.07 AM(5).jpeg",
    alt: "Vestido rosa claro con falda amplia y talle trabajado.",
    aspect: "4 / 5",
  },
  olivia: {
    src: "/images/WhatsApp Image 2026-12-16 at 11.05.07 AM(3).jpeg",
    alt: "Vestido dorado con bordado en un espacio exterior.",
    aspect: "4 / 5",
  },
};

const demoDesign = resolveStoreDesign({
  brand: {
    displayName: "Lomarconi Alta Costura",
    tagline: "Vestidos a medida para momentos que se recuerdan.",
    faviconUrl: "/favicon.svg",
    ogImageUrl: "/og-image.svg",
    locale: "es-AR",
    whatsappDefaultMessage:
      "¡Hola Lorena! Me gustaría coordinar una entrevista para un vestido a medida.",
  },
  theme: {
    palette: {
      background: "#E9E8E8",
      foreground: "#000000",
      primary: "#000000",
      secondary: "#DFC2B4",
      ink: "#000000",
      accent: "#FEE6C4",
      onPrimary: "#FFFFFF",
      surface: "#FFFFFF",
    },
    fonts: { sans: "agrandir", display: "the-seasons", accent: "alex-brush" },
    radiusCard: "0.125rem",
    radiusButton: "0.125rem",
    shadowSoft: "0 10px 28px rgb(0 0 0 / 0.06)",
    texture: "none",
  },
  layout: { heroVariant: "split-photo" },
});

export const demoBusiness: PublicBusinessInfo = {
  businessName: "Lomarconi Alta Costura",
  brand: resolveBrand(demoDesign, "Lomarconi Alta Costura"),
  design: demoDesign,
  whatsappNumber: DEMO_WHATSAPP_NUMBER,
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/lomarconi.altacostura/" },
  ],
  // Placeholder until Lorena confirms.
  businessHours: "Atención con turno previo. Horario a confirmar.",
  // Placeholder until Lorena confirms.
  address: "Ubicación a confirmar.",
  sections: { ...ALL_SECTIONS_VISIBLE, puntuaciones: false },
};

export const demoProducts: Product[] = [
  {
    id: "vestido-bruma",
    name: "Bruma",
    category: "Novias",
    description: "Una referencia serena, con bordado delicado y una línea pensada para sentirse cómoda.",
    availability: "por-encargo",
    image: demoGalleryImages.bruma.src,
    alt: demoGalleryImages.bruma.alt,
    aspect: "4 / 5",
    gallery: [demoGalleryImages.bruma],
    whatsappMessage: "¡Hola Lorena! Me gustaría consultar por el diseño Bruma.",
    isFeatured: true,
  },
  {
    id: "vestido-alba",
    name: "Alba",
    category: "Novias",
    description: "Brillos suaves y una silueta de gala para una noche que no necesita ostentación.",
    availability: "por-encargo",
    image: demoGalleryImages.alba.src,
    alt: demoGalleryImages.alba.alt,
    aspect: "4 / 5",
    gallery: [demoGalleryImages.alba],
    whatsappMessage: "¡Hola Lorena! Me gustaría consultar por el diseño Alba.",
    isFeatured: true,
  },
  {
    id: "vestido-cielo",
    name: "Cielo",
    category: "Quinceañeras",
    description: "Una falda amplia y luminosa, pensada como punto de partida para construir un vestido propio.",
    availability: "por-encargo",
    image: demoGalleryImages.cielo.src,
    alt: demoGalleryImages.cielo.alt,
    aspect: "4 / 5",
    gallery: [demoGalleryImages.cielo],
    whatsappMessage: "¡Hola Lorena! Me gustaría consultar por el diseño Cielo.",
    isFeatured: true,
  },
  {
    id: "vestido-luz",
    name: "Luz",
    category: "Quinceañeras",
    description: "Detalle brillante y volumen suave para una celebración con identidad propia.",
    availability: "por-encargo",
    image: demoGalleryImages.luz.src,
    alt: demoGalleryImages.luz.alt,
    aspect: "4 / 5",
    gallery: [demoGalleryImages.luz],
    whatsappMessage: "¡Hola Lorena! Me gustaría consultar por el diseño Luz.",
    isFeatured: true,
  },
  {
    id: "vestido-noche",
    name: "Noche",
    category: "Egresadas",
    description: "Una línea con presencia y movimiento para una noche especial.",
    availability: "por-encargo",
    image: demoGalleryImages.noche.src,
    alt: demoGalleryImages.noche.alt,
    aspect: "4 / 5",
    gallery: [demoGalleryImages.noche],
    whatsappMessage: "¡Hola Lorena! Me gustaría consultar por el diseño Noche.",
    isFeatured: true,
  },
  {
    id: "vestido-olivia",
    name: "Olivia",
    category: "Egresadas",
    description: "Textura, brillo y color como base para conversar una versión propia.",
    availability: "por-encargo",
    image: demoGalleryImages.olivia.src,
    alt: demoGalleryImages.olivia.alt,
    aspect: "4 / 5",
    gallery: [demoGalleryImages.olivia],
    whatsappMessage: "¡Hola Lorena! Me gustaría consultar por el diseño Olivia.",
    isFeatured: false,
  },
];

export const demoHomeContent: PublicHomeContent = {
  hero: {
    titulo: "Tu mejor versión no se compra. Se crea puntada a puntada.",
    contenido:
      "Trabajo vestidos a medida para novias, quinceañeras y egresadas. Cada diseño nace en una entrevista y se construye con tiempo, pruebas y cuidado.",
    image: {
      src: "/Gemini_Generated_Image.jpeg",
      alt: "Atelier de alta costura con telas, patrones y vestido de novia.",
      aspect: "16 / 9",
    },
  },
  brandStory: {
    titulo: "Cada vestido empieza con una historia.",
    contenido:
      "Estudié diseño de indumentaria y mi primera clienta fue una amiga que se casaba: su marido tuvo la idea de regalarle el vestido. Hacerlo de forma manual me encantó, y de ese primer vestido llegaron nuevas clientas. Desde 2013 acompaño a novias, quinceañeras y egresadas, y trabajo con pocas clientas a la vez para dedicarle a cada vestido el tiempo que merece.",
    image: {
      src: demoGalleryImages.bruma.src,
      alt: demoGalleryImages.bruma.alt,
      aspect: "4 / 3",
    },
  },
  process: [
    {
      id: "entrevista",
      step: "01",
      stepName: "Entrevista presencial",
      titulo: "Nos conocemos en persona",
      contenido:
        "Conversamos sobre tu evento, tus ideas y cómo querés sentirte. La entrevista es presencial para conocer tu imagen y tu morfología.",
      image: { src: demoGalleryImages.bruma.src, alt: demoGalleryImages.bruma.alt, aspect: "3 / 2" },
    },
    {
      id: "diseno",
      step: "02",
      stepName: "Diseño y ajustes",
      titulo: "Definimos el diseño",
      contenido:
        "Revisamos referencias, hacemos ajustes y cerramos juntas el diseño final.",
      image: { src: demoGalleryImages.cielo.src, alt: demoGalleryImages.cielo.alt, aspect: "3 / 2" },
    },
    {
      id: "cotizacion",
      step: "03",
      stepName: "Cotización",
      titulo: "Hablamos del presupuesto",
      contenido:
        "Con el diseño definido preparo la cotización. La forma de pago se pacta en cada caso.",
      image: { src: demoGalleryImages.alba.src, alt: demoGalleryImages.alba.alt, aspect: "3 / 2" },
    },
    {
      id: "confeccion",
      step: "04",
      stepName: "Toma de medidas y confección",
      titulo: "Empiezo a darle forma",
      contenido:
        "Tomo tus medidas, compro los materiales y te comparto avances durante la confección.",
      image: { src: demoGalleryImages.olivia.src, alt: demoGalleryImages.olivia.alt, aspect: "3 / 2" },
    },
    {
      id: "pruebas",
      step: "05",
      stepName: "Pruebas",
      titulo: "Ajustamos cada detalle",
      contenido:
        "Hacemos cinco pruebas, con unos diez días entre una y otra. Los cambios de diseño se plantean entre la primera y la segunda.",
      image: { src: demoGalleryImages.noche.src, alt: demoGalleryImages.noche.alt, aspect: "3 / 2" },
    },
    {
      id: "entrega",
      step: "06",
      stepName: "Entrega",
      titulo: "Llegás con calma a tu evento",
      contenido:
        "La entrega se coordina entre la cuarta y la quinta prueba, con el objetivo de tenerlo listo quince días antes del evento.",
      image: { src: demoGalleryImages.luz.src, alt: demoGalleryImages.luz.alt, aspect: "3 / 2" },
    },
  ],
  testimonials: [],
  gallery: [
    { id: "demo-1", src: demoGalleryImages.bruma.src, alt: demoGalleryImages.bruma.alt, aspect: "4 / 5" },
    { id: "demo-2", src: demoGalleryImages.cielo.src, alt: demoGalleryImages.cielo.alt, aspect: "4 / 5" },
    { id: "demo-3", src: demoGalleryImages.olivia.src, alt: demoGalleryImages.olivia.alt, aspect: "4 / 5" },
    { id: "demo-4", src: demoGalleryImages.noche.src, alt: demoGalleryImages.noche.alt, aspect: "4 / 5" },
    { id: "demo-5", src: demoGalleryImages.alba.src, alt: demoGalleryImages.alba.alt, aspect: "4 / 5" },
    { id: "demo-6", src: demoGalleryImages.luz.src, alt: demoGalleryImages.luz.alt, aspect: "4 / 5" },
  ],
  finalCta: {
    titulo: "Tu momento merece tiempo y dedicación.",
    contenido:
      "Trabajo con cupos limitados para acompañar cada vestido de principio a fin. Contame qué estás imaginando y coordinamos tu entrevista.",
  },
};

