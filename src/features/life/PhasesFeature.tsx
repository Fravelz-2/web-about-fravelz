import { Icon } from "@/components/ui/Icon";
import { lifePhases } from "@/content/life/phases";
import { COUNTDOWN_CONFIG } from "@/features/herramientas/inicio/config/countdowns";
import { cn } from "@/lib/cn";
import { getPhaseStatus } from "@/lib/lifeNow";

const PHASE_ICONS: Record<number, string> = {
  1: "lucide:home",
  2: "lucide:book-open",
  3: "lucide:drama",
  4: "lucide:globe-2",
  5: "lucide:landmark",
  6: "lucide:flag",
  7: "lucide:globe",
  8: "lucide:sparkles",
  9: "lucide:sunset",
};

/** Countdown cuyo título nombra cada fase (misma narrativa del árbol). */
const PHASE_COUNTDOWN: Record<number, string> = {
  1: "responsabilidad",
  2: "invisibilidad",
  3: "brote",
  4: "eminencia",
  5: "amor-odio",
  6: "sombra-del-campo",
  7: "raices-ajenas",
  8: "nueva-era",
  9: "ignorancia",
};

function phaseTitle(phaseId: number, fallback: string): string {
  const id = PHASE_COUNTDOWN[phaseId];
  return COUNTDOWN_CONFIG.find((c) => c.id === id)?.title ?? fallback;
}

/** Las 9 fases: fecha y título del countdown correspondiente. */
export function PhasesFeature() {
  const now = new Date();

  return (
    <section
      id="fases"
      aria-label="Las 9 fases de vida"
      className="mx-auto mt-10 max-w-5xl scroll-mt-20 px-4 md:px-6"
    >
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
        {lifePhases.map((phase) => {
          const current = getPhaseStatus(phase, now) === "current";
          return (
            <li
              key={phase.id}
              aria-current={current ? "step" : undefined}
              className={cn(
                "flex gap-3 rounded-2xl border p-4",
                current
                  ? "border-glow/50 bg-glow/15"
                  : "border-paper/10 bg-ink-soft/40",
              )}
            >
              <span className="text-glow mt-0.5">
                <Icon name={PHASE_ICONS[phase.id] ?? "lucide:pin"} size={22} />
              </span>
              <div className="min-w-0">
                <p className="text-mist text-xs">
                  Fase {phase.id} · {phase.years}
                  {current ? <span className="sr-only"> (fase actual)</span> : null}
                </p>
                <p className="text-paper mt-1 text-sm leading-snug font-semibold">
                  {phaseTitle(phase.id, phase.name)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
