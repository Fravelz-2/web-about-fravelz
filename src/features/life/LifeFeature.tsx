import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import {
  getPersonalInfo,
  getPersonalStats,
  values,
} from "@/content/life/personal";
import { valueGroups } from "@/content/life/valores";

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
              Valores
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
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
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
                <p className="text-paper text-lg font-semibold">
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
        eyebrow="Mi forma de vivir"
        title="Principios personales"
        lead="Cómo intento organizarme y avanzar."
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

      {valueGroups.map((group) => (
        <Section
          key={group.id}
          id={group.id}
          eyebrow={group.eyebrow}
          title={group.title}
          lead={group.lead}
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {group.items.map((item) => (
              <article
                key={item.id}
                className="border-paper/10 bg-ink-soft/50 rounded-2xl border p-6"
              >
                <div className="text-glow mb-4">
                  <Icon name={item.icon} size={28} />
                </div>
                <h3 className="text-paper text-xl font-semibold">{item.title}</h3>
                <p className="text-paper-muted mt-3 text-sm leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}
