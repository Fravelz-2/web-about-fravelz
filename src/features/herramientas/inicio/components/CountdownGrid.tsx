"use client";

import "./countdown-accordion.css";

import { useCallback, useState } from "react";
import { useClientNow } from "@/lib/useClientNow";
import { getTimeRemaining } from "@/features/herramientas/inicio/lib/countdown";
import { CountdownCard } from "./CountdownCard";
import type { CountdownItem } from "@/features/herramientas/inicio/config/countdowns";
import type { TimeRemaining } from "@/features/herramientas/inicio/lib/countdown";

const TICK_MS = 1000;

type CountdownGridProps = {
  countdowns: CountdownItem[];
};

function shortSummary(data: TimeRemaining): string {
  if (data.passed) return "¡Llegó!";
  const parts: string[] = [];
  if (data.years > 0) parts.push(`${data.years}a`);
  if (data.months > 0) parts.push(`${data.months}m`);
  parts.push(`${data.days}d`);
  return parts.join(", ");
}

/** Primer countdown que aún no ha llegado (el "siguiente" activo). */
function getNextActiveId(countdowns: CountdownItem[], now: Date): string | null {
  for (const config of countdowns) {
    if (!getTimeRemaining(now, config.targetDate).passed) {
      return config.id;
    }
  }
  return null;
}

function buildDefaultOpenIds(countdowns: CountdownItem[], now: Date | null): Set<string> {
  if (!now) return new Set();
  const nextId = getNextActiveId(countdowns, now);
  return nextId ? new Set([nextId]) : new Set();
}

export function CountdownGrid({ countdowns }: CountdownGridProps) {
  const now = useClientNow(TICK_MS);
  // `null` = el visitante aún no abrió ni cerró nada: se abre el siguiente countdown activo.
  const [chosenIds, setChosenIds] = useState<Set<string> | null>(null);
  const openIds = chosenIds ?? buildDefaultOpenIds(countdowns, now);

  const toggle = useCallback(
    (id: string) => {
      const next = new Set(openIds);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      setChosenIds(next);
    },
    [openIds],
  );

  return (
    <div className="space-y-2" role="list">
      {countdowns.map((config) => {
        const data = now ? getTimeRemaining(now, config.targetDate) : null;
        const isOpen = data !== null && openIds.has(config.id);

        return (
          <div key={config.id} className="countdown-accordion-item" role="listitem">
            <button
              type="button"
              className="countdown-accordion-trigger cursor-pointer select-none"
              aria-expanded={isOpen}
              aria-controls={`panel-${config.id}`}
              id={`trigger-${config.id}`}
              onClick={() => toggle(config.id)}
            >
              <span className="text-text min-w-0 flex-1 truncate font-semibold">
                {config.title}
              </span>
              <span className="text-muted shrink-0 text-sm">
                {data ? shortSummary(data) : ""}
              </span>
              <svg
                className="chevron"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {isOpen && data && (
              <div
                id={`panel-${config.id}`}
                role="region"
                aria-labelledby={`trigger-${config.id}`}
                className="countdown-accordion-panel"
              >
                <CountdownCard config={config} data={data} hideHeader />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
