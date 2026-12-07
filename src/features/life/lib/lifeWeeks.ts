import { midnightInTimeZone, COLOMBIA_TIME_ZONE } from "@/lib/dates";
import { BIRTH_DAY, BIRTH_MONTH, BIRTH_YEAR } from "@/content/life/birth";

export const LIFE_YEARS = 60;
export const WEEKS_PER_YEAR = 52;
export const LIFE_WEEK_COUNT = LIFE_YEARS * WEEKS_PER_YEAR;
export const DECAY_WEEKS = 52;
export const ALIVE_FLOOR = 0.05;
export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export const lifeTimeZone = COLOMBIA_TIME_ZONE;

/** Medianoche del nacimiento en Colombia. */
export function birthInstant(): Date {
  return midnightInTimeZone(BIRTH_YEAR, BIRTH_MONTH, BIRTH_DAY);
}

/** Semanas enteras desde el nacimiento. Negativo si la fecha es anterior. */
export function weekIndexSinceBirth(instant: Date, birth: Date = birthInstant()): number {
  return Math.floor((instant.getTime() - birth.getTime()) / WEEK_MS);
}

/**
 * 100 % en la semana del pulso. Cada semana completa sin otro pulso baja
 * 95/52 puntos. A las 52 semanas queda en el piso de 5 %.
 */
export function aliveProbability(silentWeeks: number): number {
  if (silentWeeks <= 0) return 1;
  const raw = 1 - (0.95 * silentWeeks) / DECAY_WEEKS;
  return Math.max(ALIVE_FLOOR, raw);
}

export type WeekKind = "future" | "unconfirmed" | "confirmed" | "fading";

export function weekKind(
  weekIndex: number,
  currentWeek: number,
  pulseWeek: number | null,
): WeekKind {
  if (weekIndex > currentWeek) return "future";
  if (pulseWeek === null) return "unconfirmed";
  if (weekIndex <= pulseWeek) return "confirmed";
  return "fading";
}

/** Relleno de una semana vivida. En 5 % sigue siendo un cuadrado visible. */
export function livedFill(probability: number): string {
  const t = Math.min(1, Math.max(0, (probability - ALIVE_FLOOR) / (1 - ALIVE_FLOOR)));
  const r = Math.round(143 + (232 - 143) * t);
  const g = Math.round(58 + (232 - 58) * t);
  const b = Math.round(52 + (237 - 52) * t);
  return `rgb(${r} ${g} ${b})`;
}

export function formatAlivePercent(probability: number): string {
  const pct = probability * 100;
  const digits = Math.abs(pct - Math.round(pct)) < 0.05 ? 0 : 1;
  const text = pct.toLocaleString("es-CO", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return `${text} %`;
}
