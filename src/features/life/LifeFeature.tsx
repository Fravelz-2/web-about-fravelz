import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import {
  achievements,
  getPersonalInfo,
  getPersonalStats,
  values,
} from "@/content/life/personal";
import { hobbies } from "@/content/life/hobbies";
import { worlds } from "@/content/life/worlds";

export function LifeFeature() {
  const now = new Date();
  const personalInfo = getPersonalInfo(now);
  const personalStats = getPersonalStats(now);

  return (
    <>
      {/* Intro / identidad (antes tanstack hero) */}
      <section
        id="valores"
        aria-label="Quién soy hoy"
        className="section-pad relative scroll-mt-[calc(var(--header-height)+1rem)] py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mb-12 max-w-3xl md:mb-16" data-reveal>
            <p className="text-glow mb-3 text-xs font-medium tracking-[0.22em] uppercase">
              Valores · Fase {personalInfo.currentPhase}
            </p>
            <h2 className="font-display text-paper text-4xl leading-[1.1] tracking-tight text-balance md:text-5xl lg:text-6xl">
              {personalInfo.name}
              <span className="text-glow"> · {personalInfo.alias}</span>
            </h2>
            <p className="text-paper-muted mt-5 max-w-2xl text-lg text-pretty md:text-xl">
              {personalInfo.bio.short}
            </p>
            <p className="text-mist mt-4 max-w-2xl text-base leading-relaxed md:text-lg">
              {personalInfo.bio.long.split("\n\n")[0]}
            </p>
            <blockquote className="border-glow/40 text-ice/90 mt-8 border-l-2 pl-4 italic">
              {personalInfo.bio.quote}
            </blockquote>
          </header>

          <div
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
            data-stagger
          >
            {personalStats.map((stat) => (
              <div
                key={stat.label}
                className="border-paper/10 bg-ink-soft/60 rounded-2xl border p-4 text-center"
              >
                <div className="text-glow mb-2 flex justify-center">
                  <Icon name={stat.icon} size={22} />
                </div>
                <p className="text-paper text-xl font-semibold">
                  {stat.value}
                  {stat.suffix ? (
                    <span className="text-mist ml-1 text-sm font-normal">
                      {stat.suffix}
                    </span>
                  ) : null}
                </p>
                <p className="text-mist mt-1 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section
        id="principios"
        eyebrow="Brújula"
        title="Valores y principios"
        lead="Reglas que uso todos los días. No decoración."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {values.map((value) => (
            <article
              key={value.id}
              className="border-paper/10 bg-ink-soft/50 rounded-2xl border p-6"
            >
              <div className="text-glow mb-4">
                <Icon name={value.icon} size={28} />
              </div>
              <h3 className="text-paper text-xl font-semibold">{value.title}</h3>
              <p className="text-paper-muted mt-3 text-sm leading-relaxed">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="logros"
        eyebrow="Hitos"
        title="Lo que ya va en marcha"
        lead={`No es un CV. Es la bitácora de la Fase ${personalInfo.currentPhase}.`}
      >
        <ol className="relative space-y-6 border-l border-paper/15 pl-6" data-stagger>
          {achievements.map((item) => (
            <li key={item.id} className="relative">
              <span className="bg-glow absolute top-1.5 -left-[1.9rem] size-2.5 rounded-full" />
              <div className="border-paper/10 bg-ink-soft/40 flex flex-col gap-2 rounded-2xl border p-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-3">
                  <div className="text-glow mt-0.5">
                    <Icon name={item.icon} size={22} />
                  </div>
                  <div>
                    <p className="text-mist text-xs tracking-wide uppercase">
                      {item.year}
                    </p>
                    <h3 className="text-paper mt-1 text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-paper-muted mt-2 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                <span className="text-glow/90 shrink-0 text-xs tracking-wider uppercase">
                  {item.status === "completed"
                    ? "Hecho"
                    : item.status === "in-progress"
                      ? "En curso"
                      : item.status}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="mundos"
        eyebrow="Mundos"
        title="Dónde vivo creativamente"
        lead="Pasiones reales. No un portfolio técnico disfrazado."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {worlds.map((world) => (
            <article
              key={world.id}
              className="border-paper/10 bg-ink-soft/50 flex flex-col rounded-2xl border p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="text-glow">
                  <Icon name={world.icon} size={28} />
                </div>
                <span className="text-mist bg-ink/60 rounded-full px-2.5 py-1 text-[11px]">
                  {world.relatedTo}
                </span>
              </div>
              <h3 className="text-paper text-xl font-semibold">{world.title}</h3>
              <p className="text-paper-muted mt-2 text-sm">{world.description}</p>
              <p className="text-mist mt-4 line-clamp-4 flex-1 text-sm leading-relaxed">
                {world.details}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="hobbies"
        eyebrow="Fuera de meta"
        title="Hobbies"
        lead="Lo que también alimenta el canal y el plan."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {hobbies.map((hobby) => (
            <article
              key={hobby.id}
              className="border-paper/10 bg-ink-soft/50 rounded-2xl border p-6"
            >
              <div className="text-glow mb-4">
                <Icon name={hobby.icon} size={26} />
              </div>
              <h3 className="text-paper text-lg font-semibold">{hobby.title}</h3>
              <p className="text-paper-muted mt-2 text-sm leading-relaxed">
                {hobby.description}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
