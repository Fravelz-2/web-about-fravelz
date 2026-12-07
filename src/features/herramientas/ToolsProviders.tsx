"use client";

import type { ReactNode } from "react";
import { PomodoroProvider } from "@/features/herramientas/pomodoro/context/PomodoroContext";
import { TimerProvider } from "@/features/herramientas/temporizador/context/TimerContext";

export function ToolsProviders({ children }: { children: ReactNode }) {
  return (
    <TimerProvider>
      <PomodoroProvider>{children}</PomodoroProvider>
    </TimerProvider>
  );
}
