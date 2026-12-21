export function getConfirmedBusinessHours(value: string | null): string | null {
  const trimmed = value?.trim();
  if (!trimmed || /\b(a confirmar|por definir|sin definir)\b/i.test(trimmed)) return null;
  return trimmed;
}
