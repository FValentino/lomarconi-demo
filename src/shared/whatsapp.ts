// business_settings.whatsapp_number is the only source. WhatsApp is optional: when no valid
// number is configured, callers must hide the CTA instead of rendering a broken/fake link.
export function resolveWaNumber(storedNumber?: string | null): string | null {
  const trimmed = storedNumber?.trim();
  return trimmed ? trimmed : null;
}

export function buildWaLink(message: string, number: string | null | undefined): string | null {
  if (!number) return null;
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  general: "¡Hola Lorena! Me gustaría coordinar una entrevista para un vestido a medida.",
  interview: "Hola Lorena, quería coordinar una entrevista",
  customOrder: "¡Hola Lorena! Tengo una idea para un vestido a medida y me gustaría coordinar una entrevista.",
  product: (name: string) => `¡Hola Lorena! Me gustaría consultar por el diseño ${name}.`,
} as const;