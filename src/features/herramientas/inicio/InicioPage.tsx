import {
  InicioCountdowns,
  InicioHero,
} from "@/features/herramientas/inicio/components/InicioSection";
import { LifeInWeeks } from "@/features/life/LifeInWeeks";
import { PhasesFeature } from "@/features/life/PhasesFeature";
import { InicioQuickLink } from "@/components/herramientas/InicioQuickLink";

export default function InicioPage() {
  return (
    <div className="pt-8 pb-12 md:pt-10 md:pb-16">
      <InicioHero />

      <PhasesFeature />

      <InicioCountdowns />

      <div className="mx-auto mt-16 max-w-5xl space-y-8 px-4 md:px-6">
        <section className="border-border bg-surface rounded-2xl border p-6 md:p-8">
          <h2 className="text-text mb-3 text-xl font-semibold">Sobre las fases</h2>
          <p className="text-muted mb-4 leading-relaxed">
            Cada fase de mi plan de vida (son 9) tiene su contador. El
            título nombra la etapa y la descripción es una pregunta orientativa sobre lo
            que pide ese tramo, no una lista de metas exactas.
          </p>
          <p className="text-muted mb-4 leading-relaxed">
            Si todo sale bien, los primeros plazos pueden parecer demasiado amplios. La
            idea es que, al llegar a la mitad de cada fase, el progreso sea visible y
            surja la pregunta: ¿qué más se puede hacer?
          </p>
          <ul className="text-muted list-inside list-disc space-y-2 text-sm">
            <li>
              <span className="text-text font-medium">Misión:</span> construir un legado
              de avance tan sostenido que, en plazos relativamente cortos, parezca difícil
              de imaginar, y que inspire a otros a plantearse hasta dónde se puede llegar.
            </li>
            <li>
              No son predicciones ni garantías: son brújulas personales que iré afinando
              según avance la vida.
            </li>
            <li>
              En mi instagram personal, estaré subiendo pruebas según los objetivos que
              vaya alcanzando.
            </li>
          </ul>
        </section>

        <section
          id="semanas"
          aria-labelledby="semanas-heading"
          className="scroll-mt-20"
        >
          <h2 id="semanas-heading" className="text-text mb-4 text-xl font-semibold">
            Mi vida en semanas
          </h2>
          <LifeInWeeks />
        </section>

        <div className="flex flex-wrap gap-4">
          <InicioQuickLink href="/herramientas/pomodoro">Ir a Pomodoro →</InicioQuickLink>
          <InicioQuickLink href="/herramientas/temporizador">
            Ir a Temporizador →
          </InicioQuickLink>
          <InicioQuickLink href="/herramientas/hora">Ver hora mundial →</InicioQuickLink>
        </div>
      </div>
    </div>
  );
}
