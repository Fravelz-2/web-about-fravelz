"use client";

import { useEffect, useMemo, useState } from "react";
import { useClientNow } from "@/lib/useClientNow";
import { TZDate } from "@date-fns/tz";
import { format } from "date-fns";
import { es } from "date-fns/locale";

import { readLifePulseConfig, subscribeLifePulse } from "@/lib/lifePulse";
import {
  ALIVE_FLOOR,
  LIFE_WEEK_COUNT,
  LIFE_YEARS,
  WEEKS_PER_YEAR,
  aliveProbability,
  birthInstant,
  formatAlivePercent,
  lifeTimeZone,
  livedFill,
  weekIndexSinceBirth,
  weekKind,
} from "@/features/life/lib/lifeWeeks";

import "./life-weeks.css";

type PulseState = "loading" | "ready" | "missing" | "error";

function parsePulse(value: string | null): Date | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function LifeInWeeks() {
  const now = useClientNow(60_000);
  const [pulseRaw, setPulseRaw] = useState<string | null>(null);
  const config = useMemo(() => readLifePulseConfig(), []);
  const [pulseState, setPulseState] = useState<PulseState>(
    config ? "loading" : "missing",
  );

  useEffect(() => {
    if (!config) return;
    return subscribeLifePulse(
      config,
      (lastPulseAt) => {
        setPulseRaw(lastPulseAt);
        setPulseState("ready");
      },
      () => setPulseState("error"),
    );
  }, [config]);

  const birth = useMemo(() => birthInstant(), []);

  // Sin hora del visitante no hay semana actual: el HTML estático no debe llevar la del build.
  if (!now) {
    return (
      <div
        className="border-border bg-surface min-h-[40rem] rounded-2xl border p-6 md:p-8"
        aria-busy="true"
        data-reveal
      >
        <p className="text-muted text-sm">Leyendo la señal…</p>
      </div>
    );
  }

  const currentWeek = weekIndexSinceBirth(now, birth);
  const pulse = parsePulse(pulseRaw);
  const pulseWeek = pulse ? weekIndexSinceBirth(pulse, birth) : null;
  const silentWeeks = pulseWeek === null ? null : Math.max(0, currentWeek - pulseWeek);
  const nowProbability = silentWeeks === null ? null : aliveProbability(silentWeeks);
  const lived = Math.min(LIFE_WEEK_COUNT, Math.max(0, currentWeek + 1));

  const status = describeStatus(pulseState, nowProbability, silentWeeks, pulse);

  return (
    <div className="border-border bg-surface rounded-2xl border p-6 md:p-8" data-reveal>
      <p className="text-muted mb-4 max-w-3xl leading-relaxed">
        Cada cuadrado es una semana, desde el 19 de mayo de 2008 hasta los {LIFE_YEARS}{" "}
        años. El horizonte es una brújula, no una predicción. Cuando confirmo que sigo
        aquí, esa semana y todas las anteriores quedan al 100 %. Si pasa el tiempo sin esa
        señal, el color se apaga semana a semana y, al cumplir un año, se queda en{" "}
        {formatAlivePercent(ALIVE_FLOOR)}.
      </p>

      <p className="text-text mb-1 text-sm font-medium">{status}</p>
      <p className="text-muted mb-5 text-sm">
        {lived.toLocaleString("es-CO")} de {LIFE_WEEK_COUNT.toLocaleString("es-CO")}{" "}
        semanas
      </p>

      <div className="life-weeks-scroll">
        <div className="life-weeks-rows" aria-hidden="true">
          {Array.from({ length: LIFE_YEARS }, (_, year) => (
            <div className="life-weeks-row" key={year}>
              <span className="life-weeks-label">{year % 10 === 0 ? year : ""}</span>
              <div className="life-weeks-cells">
                {Array.from({ length: WEEKS_PER_YEAR }, (_, week) => {
                  const index = year * WEEKS_PER_YEAR + week;
                  const kind = weekKind(index, currentWeek, pulseWeek);
                  const fadingWeeks = pulseWeek === null ? 0 : index - pulseWeek;
                  const fill =
                    kind === "confirmed"
                      ? livedFill(1)
                      : kind === "fading"
                        ? livedFill(aliveProbability(fadingWeeks))
                        : undefined;
                  return (
                    <span
                      key={index}
                      className="life-weeks-cell"
                      data-kind={kind}
                      data-current={index === currentWeek ? "true" : undefined}
                      style={fill ? { background: fill } : undefined}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="life-weeks-legend mt-5">
        <LegendSwatch fill={livedFill(1)} label="Confirmado, 100 %" />
        <LegendSwatch fill={livedFill(ALIVE_FLOOR)} label="Piso al año, 5 %" />
        <LegendSwatch empty label="Todavía no vivida" />
      </div>
    </div>
  );
}

function describeStatus(
  state: PulseState,
  probability: number | null,
  silentWeeks: number | null,
  pulse: Date | null,
): string {
  if (state === "loading") return "Leyendo la señal…";
  if (state === "error") return "No pude leer la señal.";
  if (state === "missing" || probability === null || silentWeeks === null || !pulse) {
    return "Aún no hay señal.";
  }
  if (silentWeeks === 0) return "Ahora: 100 %. Señal de esta semana.";
  const when = format(new TZDate(pulse, lifeTimeZone), "d 'de' MMMM yyyy", {
    locale: es,
  });
  return `Ahora: ${formatAlivePercent(probability)}. Sin señal desde el ${when}.`;
}

function LegendSwatch({
  fill,
  empty,
  label,
}: {
  fill?: string;
  empty?: boolean;
  label: string;
}) {
  return (
    <span className="life-weeks-legend-item">
      <span
        className="life-weeks-cell"
        data-kind={empty ? "future" : "confirmed"}
        style={fill ? { background: fill } : undefined}
      />
      {label}
    </span>
  );
}
