import { BIRTH_DAY, BIRTH_MONTH, BIRTH_YEAR } from "@/content/life/birth";
import { lifePhases, type LifePhase } from "@/content/life/phases";
import { COLOMBIA_TIME_ZONE } from "@/lib/dates";

/** Año de la primera computadora (a los 9 años). */
export const FIRST_COMPUTER_AGE = 9;

export type PhaseStatus = "completed" | "current" | "upcoming";

/** Año, mes (1–12) y día de hoy en Colombia. */
function colombiaToday(now: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: COLOMBIA_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

/** Edad cumplida hoy (cambia sola cada 19 de mayo). */
export function getAge(now: Date = new Date()): number {
  const { year, month, day } = colombiaToday(now);
  const birthdayPassed =
    month > BIRTH_MONTH || (month === BIRTH_MONTH && day >= BIRTH_DAY);
  return year - BIRTH_YEAR - (birthdayPassed ? 0 : 1);
}

/** Año en que empieza una fase ("2026-2027" → 2026, "2046+" → 2046). */
export function phaseStartYear(phase: LifePhase): number {
  return Number.parseInt(phase.years, 10);
}

/** Años que dura el plan: del inicio de la primera fase al de la última. */
export function getPlanYears(): number {
  const first = lifePhases[0]!;
  const last = lifePhases[lifePhases.length - 1]!;
  return phaseStartYear(last) - phaseStartYear(first);
}

/** La fase actual es la última cuyo año de inicio ya llegó (mínimo la 1). */
export function getCurrentPhase(now: Date = new Date()): LifePhase {
  const { year } = colombiaToday(now);
  const started = lifePhases.filter((phase) => phaseStartYear(phase) <= year);
  return started[started.length - 1] ?? lifePhases[0]!;
}

export function getPhaseStatus(phase: LifePhase, now: Date = new Date()): PhaseStatus {
  const currentId = getCurrentPhase(now).id;
  if (phase.id < currentId) return "completed";
  return phase.id === currentId ? "current" : "upcoming";
}
