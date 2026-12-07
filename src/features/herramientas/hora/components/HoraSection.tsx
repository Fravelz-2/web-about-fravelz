"use client";

import { formatTimeInZone } from "@/lib/dates";
import { useClientNow } from "@/lib/useClientNow";

const ZONES = [
  { zone: "Asia/Shanghai", label: "China", capital: "Pekín" },
  { zone: "America/New_York", label: "Estados Unidos", capital: "Washington D.C." },
  { zone: "Europe/Moscow", label: "Rusia", capital: "Moscú" },
  { zone: "Europe/London", label: "Reino Unido", capital: "Londres" },
  { zone: "Europe/Paris", label: "Francia", capital: "París" },
  { zone: "Europe/Berlin", label: "Alemania", capital: "Berlín" },
  { zone: "Asia/Tokyo", label: "Japón", capital: "Tokio" },
  { zone: "Asia/Kolkata", label: "India", capital: "Nueva Delhi" },
  { zone: "America/Bogota", label: "Colombia", capital: "Bogotá" },
] as const;

const EMPTY_TIME = "--:--:--";

function formatZoneTime(zone: string, now: Date | null): string {
  if (!now) return EMPTY_TIME;
  try {
    return formatTimeInZone(zone, now);
  } catch {
    return "N/D";
  }
}

function ClockCard({ zone, label, capital }: (typeof ZONES)[number]) {
  const now = useClientNow(1000);
  const time = formatZoneTime(zone, now);
  return (
    <div className="border-border bg-surface flex flex-col gap-1 rounded-xl border p-4">
      <span className="text-muted text-sm font-medium">
        {label}, {capital}
      </span>
      <span className="text-accent font-mono text-2xl">{time}</span>
    </div>
  );
}

export function HoraSection() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ZONES.map((z) => (
        <ClockCard key={z.zone} {...z} />
      ))}
    </div>
  );
}
