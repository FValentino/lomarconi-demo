// Placeholder until NEXT_PUBLIC_WHATSAPP_NUMBER is set at deploy time (see .env.example)
const DEFAULT_NUMBER = "5491100000000";

export const waNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? DEFAULT_NUMBER;

export const buildWaLink = (message: string, number = waNumber) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const waMessages = {
  general: "¡Hola! Quiero consultar por sus amigurumis.",
  customOrder: "¡Hola! Quiero encargar un amigurumi personalizado.",
  product: (name: string) => `¡Hola! Quiero consultar por: ${name}.`,
} as const;
