"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { maker, type MakerChapter } from "@/content/site";
import { TextHighlight } from "@/components/motion/TextHighlight";
import { MakerChrome } from "./MakerChrome";
import { MakerOrbitCard, type MakerOrbitAction } from "./MakerOrbitCard";

gsap.registerPlugin(ScrollTrigger);

const SCROLL_VH_PER_CHAPTER = 110;
const INITIAL_VISIBLE = 3;

type OrbitItem =
  | { kind: "chapter"; chapter: MakerChapter }
  | { kind: "action"; action: MakerOrbitAction };

function applyOrbit(cards: HTMLElement[], progress: number) {
  const n = cards.length;
  if (n === 0) return 0;

  const activeFloat = n <= 1 ? 0 : progress * (n - 1);
  const narrow = window.matchMedia("(max-width: 768px)").matches;
  const radius = narrow ? 120 : 480;
  const yStep = narrow ? 90 : 190;
  const angleStep = narrow ? 48 : 68;
  const zDepth = narrow ? 160 : 400;

  cards.forEach((el, i) => {
    const dist = i - activeFloat;
    const abs = Math.abs(dist);
    const angleDeg = dist * angleStep;
    const rad = (angleDeg * Math.PI) / 180;

    const x = Math.sin(rad) * radius;
    const y = dist * yStep;
    const z = Math.cos(rad) * zDepth - zDepth;
    const scale = gsap.utils.clamp(0.5, 1, 1 - abs * 0.28);
    // Fade agresivo: solo la card activa (y un poco la vecina) se ven
    const autoAlpha = abs < 0.55 ? 1 : abs < 1.05 ? gsap.utils.clamp(0, 0.35, 1.05 - abs) : 0;
    const focus = gsap.utils.clamp(0, 1, 1 - abs * 1.5);
    const isActive = abs < 0.45;

    gsap.set(el, {
      xPercent: -50,
      yPercent: -50,
      x,
      y,
      z,
      rotateY: angleDeg * 0.92,
      scale,
      autoAlpha,
      zIndex: isActive ? 50 : Math.round(20 - abs * 10),
      force3D: true,
    });

    el.style.pointerEvents = isActive ? "auto" : "none";
    el.setAttribute("aria-hidden", isActive ? "false" : "true");

    el.querySelectorAll<HTMLElement>("[data-orbit-focus]").forEach((node) => {
      gsap.set(node, {
        autoAlpha: focus,
        y: (1 - focus) * 14,
      });
    });
  });

  return Math.round(gsap.utils.clamp(0, n - 1, activeFloat));
}

function buildOrbitItems(
  chapters: readonly MakerChapter[],
  expanded: boolean,
): OrbitItem[] {
  const remaining = chapters.length - INITIAL_VISIBLE;
  if (remaining <= 0) {
    return chapters.map((chapter) => ({ kind: "chapter" as const, chapter }));
  }

  if (!expanded) {
    return [
      ...chapters.slice(0, INITIAL_VISIBLE).map((chapter) => ({
        kind: "chapter" as const,
        chapter,
      })),
      {
        kind: "action" as const,
        action: {
          id: "ver-mas",
          tag: "Continuar",
          title: "Ver más",
          summary:
            "Hay más ramas en este árbol: creación, video y visiones que aún respiran. Sigue orbitando cuando quieras abrirlas.",
          cta: "Abrir ramas",
          remaining,
        },
      },
    ];
  }

  return [
    ...chapters.map((chapter) => ({ kind: "chapter" as const, chapter })),
    {
      kind: "action" as const,
      action: {
        id: "ver-menos",
        tag: "Volver",
        title: "Ver menos",
        summary:
          "Cierra las ramas extra y vuelve al núcleo de tres proyectos — el tronco sigue ahí.",
        cta: "Cerrar ramas",
      },
    },
  ];
}

export function MakerFeature() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const resumeIndexRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const allChapters = maker.chapters;
  const items = useMemo(
    () => buildOrbitItems(allChapters, expanded),
    [allChapters, expanded],
  );
  const total = items.length;
  const hasMore = allChapters.length > INITIAL_VISIBLE;
  const activeItem = items[activeIndex];
  const activeTag =
    activeItem?.kind === "chapter"
      ? activeItem.chapter.tag
      : (activeItem?.action.tag ?? "");

  const expand = () => {
    resumeIndexRef.current = INITIAL_VISIBLE;
    setExpanded(true);
  };

  const collapse = () => {
    resumeIndexRef.current = INITIAL_VISIBLE - 1;
    setExpanded(false);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const cards = Array.from(pin.querySelectorAll<HTMLElement>("[data-orbit-card]"));
    const resume = resumeIndexRef.current;
    resumeIndexRef.current = null;
    const startProgress =
      resume != null && total > 1 ? gsap.utils.clamp(0, 1, resume / (total - 1)) : 0;

    let latestProgress = startProgress;

    const ctx = gsap.context(() => {
      const stage = pin.querySelector<HTMLElement>("[data-orbit-stage]");
      if (stage) {
        gsap.set(stage, { perspective: 1800, transformStyle: "preserve-3d" });
      }

      const initial = applyOrbit(cards, startProgress);
      setActiveIndex(initial);
      setProgress(startProgress);

      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        pin: pin,
        pinSpacing: true,
        anticipatePin: 0,
        invalidateOnRefresh: true,
        fastScrollEnd: true,
        onUpdate: (self) => {
          latestProgress = self.progress;
          setProgress(self.progress);
          const idx = applyOrbit(cards, self.progress);
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
      if (startProgress > 0) {
        const scrollable = st.end - st.start;
        window.scrollTo({ top: st.start + scrollable * startProgress });
        st.scroll(st.start + scrollable * startProgress);
        applyOrbit(cards, startProgress);
      }
    }, pin);

    const mq = window.matchMedia("(max-width: 768px)");
    const onBreakpoint = () => {
      const idx = applyOrbit(cards, latestProgress);
      setActiveIndex((prev) => (prev === idx ? prev : idx));
      ScrollTrigger.refresh();
    };
    mq.addEventListener("change", onBreakpoint);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      mq.removeEventListener("change", onBreakpoint);
      ctx.revert();
    };
  }, [reduced, total, expanded]);

  if (reduced) {
    const reducedChapters = expanded
      ? allChapters
      : allChapters.slice(0, INITIAL_VISIBLE);

    return (
      <section
        id={maker.id}
        aria-label={maker.title}
        className="section-pad border-paper/10 bg-ink-soft/30 scroll-mt-[calc(var(--header-height)+1rem)] border-t py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mb-12 max-w-3xl md:mb-16">
            <p className="text-glow mb-3 text-xs font-medium tracking-[0.22em] uppercase">
              Créditos · universo
            </p>
            <h2 className="font-display text-paper text-4xl leading-[1.1] tracking-tight text-balance md:text-5xl lg:text-6xl">
              {maker.title}
            </h2>
            <p className="text-paper-muted mt-5 max-w-2xl text-lg text-pretty md:text-xl">
              {maker.lead}
            </p>
          </header>

          <div className="flex flex-col gap-20 md:gap-28">
            {reducedChapters.map((chapter) => (
              <article
                key={chapter.id}
                id={chapter.id}
                className="border-paper/12 grid gap-8 rounded-2xl border bg-[linear-gradient(165deg,color-mix(in_oklab,var(--ink-soft)_92%,var(--glow)_8%),color-mix(in_oklab,var(--ink)_96%,transparent))] p-6 pt-8 md:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14"
              >
                <div>
                  <p className="text-glow text-xs tracking-[0.22em] uppercase">
                    {chapter.tag}
                  </p>
                  <h3 className="font-display text-paper mt-3 text-3xl md:text-4xl">
                    {chapter.title}
                  </h3>
                  <p className="text-paper-muted mt-4 text-pretty">{chapter.summary}</p>
                  {chapter.highlight ? (
                    <p className="text-paper mt-6 text-lg">
                      <TextHighlight>{chapter.highlight}</TextHighlight>
                    </p>
                  ) : null}
                </div>
                <ul className="space-y-5">
                  {chapter.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-paper-muted before:bg-ember/70 relative pl-5 text-pretty before:absolute before:top-2.5 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:content-['']"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {hasMore ? (
              <article className="border-paper/12 rounded-2xl border bg-[linear-gradient(165deg,color-mix(in_oklab,var(--ink-soft)_92%,var(--glow)_8%),color-mix(in_oklab,var(--ink)_96%,transparent))] p-6 md:p-8">
                <p className="text-glow text-xs tracking-[0.22em] uppercase">
                  {expanded ? "Volver" : "Continuar"}
                </p>
                <h3 className="font-display text-paper mt-3 text-3xl">
                  {expanded ? "Ver menos" : "Ver más"}
                </h3>
                <button
                  type="button"
                  onClick={() => (expanded ? collapse() : expand())}
                  className="border-glow/35 bg-glow/10 text-glow hover:border-glow/60 hover:bg-glow/18 hover:text-ice mt-6 inline-flex rounded-full border px-5 py-2.5 text-xs tracking-[0.2em] uppercase transition"
                >
                  {expanded ? "Cerrar ramas" : "Abrir ramas"}
                </button>
              </article>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={maker.id}
      aria-label={maker.title}
      className="border-paper/10 bg-ink-soft/30 border-t"
    >
      <div className="section-pad mx-auto max-w-7xl scroll-mt-[calc(var(--header-height)+1rem)] pt-24 pb-10 md:pt-32 md:pb-12">
        <header className="max-w-3xl" data-reveal>
          <p className="text-glow mb-3 text-xs font-medium tracking-[0.22em] uppercase">
            Créditos · universo
          </p>
          <h2 className="font-display text-paper text-4xl leading-[1.1] tracking-tight text-balance md:text-5xl lg:text-6xl">
            {maker.title}
          </h2>
          <p className="text-paper-muted mt-5 max-w-2xl text-lg text-pretty md:text-xl">
            {maker.lead}
          </p>
        </header>
      </div>

      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${Math.max(total * SCROLL_VH_PER_CHAPTER, 400)}vh` }}
      >
        <div ref={pinRef} className="relative h-svh w-full overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute top-[8%] bottom-[14%] left-1/2 z-0 w-px -translate-x-1/2"
          >
            <div className="via-glow/40 h-full w-full bg-linear-to-b from-transparent to-transparent" />
            <div className="bg-glow/12 absolute inset-y-[18%] left-1/2 w-12 -translate-x-1/2 blur-3xl" />
          </div>

          <div
            data-orbit-stage
            className="absolute inset-0 z-10 flex items-center justify-center pb-[calc(var(--maker-chrome-h)+var(--safe-bottom))] [perspective:1800px] [transform-style:preserve-3d]"
          >
            {items.map((item, index) =>
              item.kind === "chapter" ? (
                <MakerOrbitCard
                  key={item.chapter.id}
                  kind="chapter"
                  chapter={item.chapter}
                  index={index}
                />
              ) : (
                <MakerOrbitCard
                  key={item.action.id}
                  kind="action"
                  action={item.action}
                  index={index}
                  onAction={item.action.id === "ver-mas" ? expand : collapse}
                />
              ),
            )}
          </div>

          <MakerChrome
            progress={progress}
            activeIndex={activeIndex}
            total={total}
            activeTag={activeTag}
          />
        </div>
      </div>
    </section>
  );
}
