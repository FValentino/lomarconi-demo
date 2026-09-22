import type { StaticImageData } from "next/image";
import amigurumiPersonalizado from "./assets/amigurumi-personalizado.webp";
import conejitaLuna from "./assets/conejita-luna.webp";
import dinosaurioTejido from "./assets/dinosaurio-tejido.webp";
import kitAbrazoDoble from "./assets/kit-abrazo-doble.webp";
import mantaBebe from "./assets/manta-bebe.webp";
import movilCuna from "./assets/movil-cuna.webp";
import osoClasico from "./assets/oso-clasico.webp";
import pelotaBlandita from "./assets/pelota-blandita.webp";
import sonajeroEstrella from "./assets/sonajero-estrella.webp";
import sonajeroOvejita from "./assets/sonajero-ovejita.webp";

export interface CatalogoImage {
  src: StaticImageData;
  alt: string;
  aspect: string;
}

// Photo swap = edit one entry here (src + alt); no data or component changes
// (brand-foundation "Image Registry"). Keys are a closed union of product ids so
// a mistyped id in products.ts is a compile error instead of a runtime undefined.
type CatalogoImageKey =
  | "oso-clasico"
  | "conejita-luna"
  | "dinosaurio-tejido"
  | "sonajero-estrella"
  | "sonajero-ovejita"
  | "amigurumi-personalizado"
  | "kit-abrazo-doble"
  | "manta-bebe"
  | "movil-cuna"
  | "pelota-blandita";

export const productImages = {
  "oso-clasico": {
    src: osoClasico,
    alt: "Oso amigurumi tejido a mano en tonos crema y arena",
    aspect: "4/5",
  },
  "conejita-luna": {
    src: conejitaLuna,
    alt: "Conejita amigurumi tejida a mano en tonos rosados suaves",
    aspect: "4/5",
  },
  "dinosaurio-tejido": {
    src: dinosaurioTejido,
    alt: "Dinosaurio amigurumi tejido a mano en tonos tierra",
    aspect: "4/5",
  },
  "sonajero-estrella": {
    src: sonajeroEstrella,
    alt: "Sonajero estrella tejido a mano en tonos suaves",
    aspect: "4/5",
  },
  "sonajero-ovejita": {
    src: sonajeroOvejita,
    alt: "Ovejita amigurumi lanuda con cascabel, tejida a mano",
    aspect: "4/5",
  },
  "amigurumi-personalizado": {
    src: amigurumiPersonalizado,
    alt: "Amigurumi personalizado tejido a mano en tonos cálidos",
    aspect: "4/5",
  },
  "kit-abrazo-doble": {
    src: kitAbrazoDoble,
    alt: "Dos amigurumis a juego tejidos a mano",
    aspect: "4/5",
  },
  "manta-bebe": {
    src: mantaBebe,
    alt: "Manta tejida a mano en punto calado para bebés",
    aspect: "4/5",
  },
  "movil-cuna": {
    src: movilCuna,
    alt: "Móvil de cuna con amigurumis colgantes tejidos a mano",
    aspect: "4/5",
  },
  "pelota-blandita": {
    src: pelotaBlandita,
    alt: "Pelota tejida a mano, suave y liviana",
    aspect: "4/5",
  },
} satisfies Record<CatalogoImageKey, CatalogoImage>;

/** closed union of catalog image keys — shared by products.ts and components */
export type ProductImageKey = keyof typeof productImages;