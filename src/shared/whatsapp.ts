// Placeholder until business_settings supplies a real number. There is no env override: the
// admin panel is the only way to change it, so a number can never drift from the configured one.
const DEFAULT_NUMBER = "5491100000000";

export const waNumber = DEFAULT_NUMBER;

// business_settings.whatsapp_number is the source. The placeholder keeps the CTA working when
// the row is missing, the field was cleared, or the database is unreachable.
export const resolveWaNumber = (storedNumber?: string | null): string =>
  storedNumber?.trim() || DEFAULT_NUMBER;

export const buildWaLink = (message: string, number = waNumber) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const waMessages = {
  general: "¡Hola! Quiero consultar por sus amigurumis.",
  customOrder: "¡Hola! Quiero encargar un amigurumi personalizado.",
  product: (name: string) => `¡Hola! Quiero consultar por: ${name}.`,
} as const;