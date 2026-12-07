"use client";

import { filmMeta } from "@/content/film";

type FilmChromeProps = {
  progress: number;
};

export function FilmChrome({ progress }: FilmChromeProps) {
  const showHint = progress < 0.06;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-30 p-4 sm:p-6 md:p-8"
      style={{
        bottom: "calc(var(--letterbox) + var(--safe-bottom))",
        height: "var(--film-chrome-h)",
      }}
    >
      <div className="mx-auto flex h-full w-full max-w-md flex-col justify-end gap-3 sm:mx-0">
        <p
          className="text-mist text-[0.65rem] tracking-[0.2em] uppercase transition-opacity duration-500 sm:text-xs"
          style={{ opacity: showHint ? 0.85 : 0 }}
        >
          {filmMeta.hint}
        </p>
        <div
          className="bg-paper/15 h-[2px] w-full overflow-hidden"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          aria-label="Progreso de la historia"
        >
          <div
            className="from-glow-deep to-ice h-full origin-left bg-linear-to-r"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
          />
        </div>
      </div>
    </div>
  );
}
