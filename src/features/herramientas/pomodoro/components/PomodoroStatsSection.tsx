"use client";

import { useEffect, useState } from "react";
import { PomodoroIsometricChart } from "@/features/herramientas/pomodoro/components/grafica";
import { PomodoroCookieConsent } from "@/features/herramientas/pomodoro/components/PomodoroCookieConsent";
import { PomodoroTimezoneSelector } from "@/features/herramientas/pomodoro/components/PomodoroTimezoneSelector";
import {
  ensureTimeZoneCookie,
  getCookieConsent,
  getTimeZone,
  getWeekTotals,
  POMODORO_STATS_UPDATED_EVENT,
  POMODORO_TIMEZONE_UPDATED_EVENT,
} from "@/features/herramientas/pomodoro/lib/pomodoroCookies";
import {
  findGmtOffsetByZoneId,
  formatGmtOptionLabel,
} from "@/features/herramientas/pomodoro/lib/timezoneCatalog";
import { formatGmtOffset } from "@/features/herramientas/pomodoro/lib/pomodoroTimezone";

/** Estado neutro: el HTML estático no sabe la fecha, la cookie ni la zona del visitante. */
const EMPTY_STATS: ReturnType<typeof getWeekTotals> = {
  total: 0,
  peak: { date: "", label: "—", pomodoros: 0 },
  data: Array.from({ length: 7 }, (_, i) => ({
    date: `vacio-${i}`,
    label: "",
    pomodoros: 0,
  })),
};

export function PomodoroStatsSection() {
  const [consent, setConsent] = useState<ReturnType<typeof getCookieConsent>>(null);
  const [stats, setStats] = useState(EMPTY_STATS);
  const [timeZone, setTimeZone] = useState<string | null>(null);

  useEffect(() => {
    ensureTimeZoneCookie();
    const sync = () => {
      setConsent(getCookieConsent());
      setTimeZone(getTimeZone());
      setStats(getWeekTotals());
    };
    const first = setTimeout(sync, 0);
    window.addEventListener(POMODORO_STATS_UPDATED_EVENT, sync);
    window.addEventListener(POMODORO_TIMEZONE_UPDATED_EVENT, sync);
    return () => {
      clearTimeout(first);
      window.removeEventListener(POMODORO_STATS_UPDATED_EVENT, sync);
      window.removeEventListener(POMODORO_TIMEZONE_UPDATED_EVENT, sync);
    };
  }, []);

  const { total, peak, data } = stats;
  // El catálogo de zonas sale de Intl y cambia entre servidor y navegador: solo tras montar.
  const gmtOption = timeZone ? findGmtOffsetByZoneId(timeZone) : null;
  const gmtLabel = !timeZone
    ? "tu zona"
    : gmtOption
      ? formatGmtOptionLabel(gmtOption)
      : formatGmtOffset(timeZone);

  const showChart = consent === "accepted";
  const rejected = consent === "rejected";

  return (
    <section className="mt-4 space-y-6" aria-labelledby="pomodoro-stats-heading">
      <header>
        <h2 id="pomodoro-stats-heading" className="text-text mb-2 text-2xl font-semibold">
          Estadísticas
        </h2>
        <p className="text-muted max-w-2xl text-sm">
          Resumen de los últimos 7 días según tu zona horaria ({gmtLabel}). Cada barra
          cuenta pomodoros de trabajo completados ese día local.
        </p>
      </header>

      <PomodoroCookieConsent />

      {rejected && (
        <p className="text-muted border-border bg-surface rounded-xl border px-4 py-3 text-sm">
          Has rechazado las cookies. La gráfica no guardará nuevos datos. Puedes borrar la
          cookie{" "}
          <code className="text-text font-mono text-xs">pomodoro_cookie_consent</code> en
          tu navegador y recargar para volver a elegir.
        </p>
      )}

      {!showChart && !rejected && consent === null && (
        <p className="text-muted text-sm">
          Acepta las cookies arriba para empezar a registrar tus pomodoros al terminar
          cada bloque.
        </p>
      )}

      <div className="border-border bg-surface min-h-[320px] overflow-hidden rounded-2xl border">
        <PomodoroIsometricChart
          data={data}
          total={total}
          peakLabel={peak.label}
          peakCount={peak.pomodoros}
        />
      </div>

      <PomodoroTimezoneSelector />
    </section>
  );
}
