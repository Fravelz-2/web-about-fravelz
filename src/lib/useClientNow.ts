"use client";

import { useEffect, useState } from "react";

/**
 * Hora actual solo en el navegador. Devuelve `null` en el servidor y en la
 * hidratación, para que el HTML estático no lleve la hora del build y no
 * choque con la del visitante.
 */
export function useClientNow(intervalMs: number): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, intervalMs);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [intervalMs]);

  return now;
}
