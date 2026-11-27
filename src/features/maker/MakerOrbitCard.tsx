"use client";

import { useEffect, useRef } from "react";
import type { MakerChapter } from "@/content/site";
import { TextHighlight } from "@/components/motion/TextHighlight";
import { attachWheelPassthrough } from "@/lib/wheel-passthrough";

export type MakerOrbitAction = {
  id: "ver-mas" | "ver-menos";
  tag: string;
  title: string;
  summary: string;
  cta: string;
  remaining?: number;
};

type MakerOrbitCardProps = {
  index: number;
} & (
  | { kind: "chapter"; chapter: MakerChapter; onAction?: never }
  | { kind: "action"; action: MakerOrbitAction; onAction: () => void }
);

export function MakerOrbitCard(props: MakerOrbitCardProps) {
  const { index } = props;
  const id = props.kind === "chapter" ? props.chapter.id : props.action.id;
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    return attachWheelPassthrough(el);
  }, []);

  return (
    <article
      data-orbit-card={id}
      data-orbit-index={index}
      id={id}
      className="absolute top-1/2 left-1/2 w-[min(88vw,20rem)] will-change-transform [transform-style:preserve-3d] md:w-[min(92vw,36rem)]"
    >
      <div
        ref={scrollRef}
        className="border-paper/12 relative overflow-y-auto overscroll-y-contain rounded-2xl border bg-[color-mix(in_oklab,var(--ink)_94%,var(--glow)_6%)] px-5 py-5 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.65),inset_0_1px_0_color-mix(in_oklab,var(--paper)_10%,transparent)] sm:py-6 md:px-8 md:py-8"
        style={{
          maxHeight: "calc(100svh - var(--maker-chrome-h) - var(--safe-bottom) - 3.5rem)",
          // Fondo opaco: evita que el texto de otra card “se cuele” detrás
          backgroundImage:
            "linear-gradient(165deg, color-mix(in oklab, var(--ink-soft) 96%, var(--glow) 4%), var(--ink) 100%)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_20%_0%,color-mix(in_oklab,var(--glow)_14%,transparent),transparent_55%)]"
        />

        {props.kind === "chapter" ? (
          <ChapterBody chapter={props.chapter} index={index} />
        ) : (
          <ActionBody action={props.action} index={index} onAction={props.onAction} />
        )}
      </div>
    </article>
  );
}

function ChapterBody({ chapter, index }: { chapter: MakerChapter; index: number }) {
  return (
    <div className="relative">
      <p className="text-glow text-xs tracking-[0.22em] uppercase">
        {String(index + 1).padStart(2, "0")} · {chapter.tag}
      </p>
      <h3
        data-breath
        className="font-display text-paper mt-2 text-2xl sm:mt-3 sm:text-3xl md:text-4xl lg:text-5xl"
      >
        {chapter.title}
      </h3>
      <p className="text-paper-muted mt-3 text-sm text-pretty sm:mt-4 sm:text-base md:text-lg">
        {chapter.summary}
      </p>

      {chapter.highlight ? (
        <p
          className="text-paper mt-4 text-sm sm:mt-5 sm:text-base md:text-lg"
          data-orbit-focus
        >
          <TextHighlight>{chapter.highlight}</TextHighlight>
        </p>
      ) : null}

      <ul
        className="border-paper/10 mt-5 space-y-2.5 border-t pt-4 sm:mt-6 sm:space-y-3 sm:pt-5"
        data-orbit-focus
      >
        {chapter.details.map((detail) => (
          <li
            key={detail}
            className="text-paper-muted before:bg-ember/70 relative pl-5 text-sm text-pretty before:absolute before:top-2 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:content-[''] md:text-base"
          >
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ActionBody({
  action,
  index,
  onAction,
}: {
  action: MakerOrbitAction;
  index: number;
  onAction: () => void;
}) {
  return (
    <div className="relative flex flex-col justify-center py-2 md:min-h-[18rem] md:py-0">
      <p className="text-glow text-xs tracking-[0.22em] uppercase">
        {String(index + 1).padStart(2, "0")} · {action.tag}
      </p>
      <h3
        data-breath
        className="font-display text-paper mt-2 text-2xl sm:mt-3 sm:text-3xl md:text-4xl lg:text-5xl"
      >
        {action.title}
      </h3>
      <p className="text-paper-muted mt-3 max-w-md text-sm text-pretty sm:mt-4 sm:text-base md:text-lg">
        {action.summary}
      </p>

      <div className="mt-6 sm:mt-8" data-orbit-focus>
        <button
          type="button"
          onClick={onAction}
          className="border-glow/35 bg-glow/10 text-glow hover:border-glow/60 hover:bg-glow/18 hover:text-ice inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs tracking-[0.2em] uppercase transition"
        >
          {action.cta}
          {action.remaining != null ? (
            <span className="text-ice/80 tabular-nums">· {action.remaining}</span>
          ) : null}
        </button>
      </div>
    </div>
  );
}
