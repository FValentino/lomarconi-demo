export interface Promocion {
  id: string;
  titulo: string;
  descripcion: string;
  detalle?: string;
  imagen?: { src: string; alt: string };
  href: string;
  textoCta: string;
  activa: boolean;
}

export const promociones: Promocion[] = [];