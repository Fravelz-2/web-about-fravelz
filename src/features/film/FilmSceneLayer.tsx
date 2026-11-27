"use client";

import Image from "next/image";
import type { FilmScene } from "@/content/film";

type FilmSceneLayerProps = {
  scene: FilmScene;
  isLogo?: boolean;
  /** Caption overlay only (used during frame arc) */
  captionOnly?: boolean;
};

export function FilmSceneLayer({
  scene,
  isLogo,
  captionOnly = false,
}: FilmSceneLayerProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1]"
      data-film-scene={scene.id}
      aria-hidden="true"
    >
      {!captionOnly ? (
        <div className="absolute inset-0 will-change-transform" data-film-ken={scene.id}>
          {isLogo ? (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_center,#0a1228_0%,#050a18_70%)]">
              <div className="relative h-[min(36vh,240px)] w-[min(36vh,240px)] sm:h-[min(44vh,320px)] sm:w-[min(44vh,320px)] md:h-[min(52vh,420px)] md:w-[min(52vh,420px)]">
                <Image
                  src={scene.visual}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 240px, (max-width: 768px) 320px, 420px"
                  className="object-contain drop-shadow-[0_0_40px_color-mix(in_oklab,var(--glow)_45%,transparent)]"
                  priority={scene.index === 0}
                />
              </div>
            </div>
          ) : (
            <Image
              src={scene.visual}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center brightness-[0.72] contrast-[1.05] saturate-[0.9]"
              priority={scene.index <= 1}
            />
          )}
        </div>
      ) : null}

      {!captionOnly ? (
        <>
          <div className="from-ink via-ink/45 to-ink/20 absolute inset-0 bg-linear-to-t" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,color-mix(in_oklab,var(--glow)_14%,transparent),transparent_55%)]" />
        </>
      ) : null}

      {/*
        pointer-events-none + sin overflow-y-auto: si el caption es scrollable,
        la rueda se queda atrapada y el scroll de página “a veces no responde”.
      */}
      <div
        className="section-pad absolute inset-x-0 z-10 mx-auto max-w-4xl"
        style={{
          bottom:
            "calc(var(--letterbox) + var(--film-chrome-h) + var(--safe-bottom) + 0.5rem)",
          maxHeight:
            "calc(100svh - var(--letterbox) * 2 - var(--film-chrome-h) - var(--safe-bottom) - 1.5rem)",
        }}
        data-film-caption={scene.id}
      >
        <p className="text-glow mb-1.5 text-[0.65rem] font-medium tracking-[0.24em] uppercase sm:mb-2 sm:text-xs">
          {scene.chapter}
        </p>
        <h2 className="font-display text-paper text-2xl leading-[1.1] text-balance sm:text-4xl md:text-5xl lg:text-6xl">
          {scene.title}
        </h2>
        <div className="text-paper-muted mt-3 max-w-2xl space-y-2 text-sm text-pretty sm:mt-5 sm:space-y-3 sm:text-base md:text-lg">
          {scene.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        {scene.quote ? (
          <blockquote className="border-glow/50 text-ice/90 mt-4 max-w-xl border-l-2 pl-4 text-sm italic sm:mt-6 md:text-base">
            {scene.quote}
          </blockquote>
        ) : null}
      </div>
    </div>
  );
}
