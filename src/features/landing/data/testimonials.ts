export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  /** Initials shown when no photo is configured. */
  initials: string;
  /** Optional photo URL; the demo entries intentionally omit it. */
  image?: string;
  /** Legacy demo copy has no rating; omitting it renders no stars. */
  rating?: number;
}

// Quotes are supporting copy in the approved tone; not in the spec — review wording
export const testimonials: Testimonial[] = [
  {
    id: "t-01",
    quote:
      "Le encantó el osito a mi hija; se nota el cariño en cada puntada.",
    name: "María L.",
    initials: "ML",
  },
  {
    id: "t-02",
    quote:
      "Encargué un regalo personalizado y el resultado fue hermosísimo.",
    name: "Jorge R.",
    initials: "JR",
  },
  {
    id: "t-03",
    quote:
      "Llegó todo perfecto y a tiempo. Ahora es el juguete preferido de mi sobrino.",
    name: "Carolina M.",
    initials: "CM",
  },
];