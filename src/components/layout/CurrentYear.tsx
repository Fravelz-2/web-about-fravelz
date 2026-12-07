"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Año actual: el del build al pintar y el del visitante al hidratar. */
export function CurrentYear({ initial }: { initial: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => initial,
  );

  return <>{year}</>;
}
