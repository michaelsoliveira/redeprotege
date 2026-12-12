// Amapá: UTC−3 o ano todo (sem horário de verão).
const TIME_ZONE = 'America/Belem';

export function formatDate(value: string | Date | null | undefined, opts: Intl.DateTimeFormatOptions = {}) {
  if (!value) return '';
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: TIME_ZONE, ...opts });
}

export function formatShortDate(value: string | Date | null | undefined) {
  return formatDate(value, { day: '2-digit', month: 'short', year: undefined });
}
