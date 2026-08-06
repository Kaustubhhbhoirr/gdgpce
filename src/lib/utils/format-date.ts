import { siteConfig } from '@/config/site';

const LOCALE = 'en-IN';

/**
 * Date formatting.
 *
 * Every function pins an explicit time zone. "3 PM" without a zone is a bug
 * waiting for its first international speaker (ARCHITECTURE.md §3.3).
 *
 * Server and client must agree, so we never rely on the runtime's local zone.
 */

/** "12 March 2026" */
export function formatDate(iso: string, timeZone: string = siteConfig.timezone): string {
  return new Intl.DateTimeFormat(LOCALE, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(new Date(iso));
}

/** "Thu, 12 Mar 2026" — for compact card metadata. */
export function formatDateShort(iso: string, timeZone: string = siteConfig.timezone): string {
  return new Intl.DateTimeFormat(LOCALE, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone,
  }).format(new Date(iso));
}

/** "4:30 pm" */
export function formatTime(iso: string, timeZone: string = siteConfig.timezone): string {
  return new Intl.DateTimeFormat(LOCALE, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone,
  }).format(new Date(iso));
}

/** "Thu, 12 Mar 2026 · 4:30 pm" */
export function formatDateTime(iso: string, timeZone: string = siteConfig.timezone): string {
  return `${formatDateShort(iso, timeZone)} · ${formatTime(iso, timeZone)}`;
}

/**
 * A date range, collapsing the redundant half when both ends share a day.
 * "12 Mar 2026, 4:30 pm – 6:00 pm" vs "12 Mar – 14 Mar 2026".
 */
export function formatDateRange(
  startIso: string,
  endIso: string | undefined,
  timeZone: string = siteConfig.timezone,
): string {
  if (!endIso) return formatDateTime(startIso, timeZone);

  const sameDay = formatDate(startIso, timeZone) === formatDate(endIso, timeZone);
  return sameDay
    ? `${formatDateShort(startIso, timeZone)}, ${formatTime(startIso, timeZone)} – ${formatTime(endIso, timeZone)}`
    : `${formatDateShort(startIso, timeZone)} – ${formatDateShort(endIso, timeZone)}`;
}

/**
 * Machine-readable value for <time dateTime="…">.
 * Always emit this alongside human-readable text — screen readers and search
 * engines both rely on it.
 */
export function toDateTimeAttribute(iso: string): string {
  return new Date(iso).toISOString();
}
