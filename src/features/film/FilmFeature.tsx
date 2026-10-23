"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  filmFrameArc,
  filmFrameScenes,
  filmMeta,
  filmScenes,
  filmSequenceManifest,
  filmStillScenes,
  type FilmFrameManifest,
  type FilmKen,
  type FilmScene,
} from "@/content/film";
import { FilmChrome } from "./FilmChrome";
import { FilmFrameSequence } from "./FilmFrameSequence";
import { FilmSceneLayer } from "./FilmSceneLayer";

gsap.registerPlugin(ScrollTrigger);

function kenVars(ken: FilmKen) {
  switch (ken) {
    case "in":
      return { from: { scale: 1.12 }, to: { scale: 1 } };
    case "out":
      return { from: { scale: 1 }, to: { scale: 1.14 } };
    case "left":
      return { from: { xPercent: 4, scale: 1.08 }, to: { xPercent: -4, scale: 1.08 } };
    case "right":
      return { from: { xPercent: -4, scale: 1.08 }, to: { xPercent: 4, scale: 1.08 } };
  }
}

function scheduleStillScene(
  tl: gsap.core.Timeline,
  pin: HTMLElement,
  scene: FilmScene,
  start: number,
  end: number,
  fade: number,
  isFirst: boolean,
  isLast: boolean,
) {
  const layer = pin.querySelector<HTMLElement>(`[data-film-scene="${scene.id}"]`);
  const kenEl = pin.querySelector<HTMLElement>(`[data-film-ken="${scene.id}"]`);
  const caption = pin.querySelector<HTMLElement>(`[data-film-caption="${scene.id}"]`);
  if (!layer) return;

  gsap.set(layer, { autoAlpha: isFirst ? 1 : 0 });
  if (caption) gsap.set(caption, { y: isFirst ? 0 : 28, autoAlpha: isFirst ? 1 : 0 });

  if (!isFirst) {
    tl.to(layer, { autoAlpha: 1, duration: fade }, start);
    if (caption) {
      tl.to(caption, { y: 0, autoAlpha: 1, duration: fade * 1.4 }, start);
    }
  }

  if (!isLast) {
    tl.to(layer, { autoAlpha: 0, duration: fade }, end - fade);
    if (caption) {
      tl.to(caption, { y: -20, autoAlpha: 0, duration: fade }, end - fade);
    }
  }

  if (kenEl) {
    const { from, to } = kenVars(scene.ken);
    gsap.set(kenEl, from);
    tl.fromTo(kenEl, from, { ...to, duration: end - start }, start);
  }
}

export function FilmFeature() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [manifest, setManifest] = useState<FilmFrameManifest | null>(() =>
    filmFrameArc.enabled && filmSequenceManifest.frameCount > 0
      ? filmSequenceManifest
      : null,
  );
  const [frameCueId, setFrameCueId] = useState<string | null>(null);

  const stillBefore = useMemo(
    () => filmStillScenes.filter((s) => s.index < filmFrameScenes[0]!.index),
    [],
  );
  const stillAfter = useMemo(
    () => filmStillScenes.filter((s) => s.index > filmFrameScenes.at(-1)!.index),
    [],
  );

  const framesEnabled = filmFrameArc.enabled && Boolean(manifest);
  const frameUnits = framesEnabled ? filmFrameArc.scrollUnits : filmFrameScenes.length;
  const totalUnits = stillBefore.length + frameUnits + stillAfter.length;

  const frameRange = useMemo(() => {
    const start = stillBefore.length / totalUnits;
    const end = (stillBefore.length + frameUnits) / totalUnits;
    return { start, end };
  }, [stillBefore.length, frameUnits, totalUnits]);

  const frameLocalProgress =
    progress <= frameRange.start
      ? 0
      : progress >= frameRange.end
        ? 1
        : (progress - frameRange.start) / (frameRange.end - frameRange.start);

  const framesActive =
    framesEnabled &&
    progress >= frameRange.start - 0.01 &&
    progress <= frameRange.end + 0.01;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!filmFrameArc.enabled) return;
    let cancelled = false;
    void fetch(filmFrameArc.manifestUrl)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: FilmFrameManifest | null) => {
        if (cancelled || !data?.frameCount) return;
        setManifest(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const onCueSceneId = useCallback((id: string | null) => {
    setFrameCueId(id);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const ctx = gsap.context(() => {
      const titleEl = pin.querySelector('[data-film-scene="title"]');
      // Ensure first still is visible even before ScrollTrigger measures.
      if (titleEl) gsap.set(titleEl, { autoAlpha: 1 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          pin: pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
          },
        },
      });

      const fadeUnit = 0.08 / totalUnits;
      let cursor = 0;

      stillBefore.forEach((scene, i) => {
        const start = cursor / totalUnits;
        const end = (cursor + 1) / totalUnits;
        scheduleStillScene(tl, pin, scene, start, end, fadeUnit, i === 0, false);
        cursor += 1;
      });

      if (framesEnabled) {
        filmFrameScenes.forEach((scene) => {
          const layer = pin.querySelector<HTMLElement>(`[data-film-scene="${scene.id}"]`);
          const caption = pin.querySelector<HTMLElement>(
            `[data-film-caption="${scene.id}"]`,
          );
          if (layer) gsap.set(layer, { autoAlpha: 0 });
          if (caption) gsap.set(caption, { y: 28, autoAlpha: 0 });
        });
        cursor += frameUnits;
      } else {
        filmFrameScenes.forEach((scene) => {
          const start = cursor / totalUnits;
          const end = (cursor + 1) / totalUnits;
          scheduleStillScene(tl, pin, scene, start, end, fadeUnit, false, false);
          cursor += 1;
        });
      }

      stillAfter.forEach((scene, i) => {
        const start = cursor / totalUnits;
        const end = (cursor + 1) / totalUnits;
        scheduleStillScene(
          tl,
          pin,
          scene,
          start,
          end,
          fadeUnit,
          false,
          i === stillAfter.length - 1,
        );
        cursor += 1;
      });
    }, pin);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [reduced, totalUnits, frameUnits, framesEnabled, stillBefore, stillAfter]);

  useEffect(() => {
    if (reduced || !framesEnabled) return;
    const pin = pinRef.current;
    if (!pin) return;

    filmFrameScenes.forEach((scene) => {
      const layer = pin.querySelector<HTMLElement>(`[data-film-scene="${scene.id}"]`);
      const caption = pin.querySelector<HTMLElement>(`[data-film-caption="${scene.id}"]`);
      const on = frameCueId === scene.id && framesActive;
      if (layer) {
        gsap.to(layer, {
          autoAlpha: on ? 1 : 0,
          duration: 0.25,
          overwrite: "auto",
        });
      }
      if (caption) {
        gsap.to(caption, {
          autoAlpha: on ? 1 : 0,
          y: on ? 0 : 16,
          duration: 0.3,
          overwrite: "auto",
        });
      }
    });
  }, [frameCueId, framesActive, framesEnabled, reduced]);

  if (reduced) {
    return (
      <section
        id={filmMeta.id}
        aria-label="Película — historia personal"
        className="section-pad bg-ink py-24"
      >
        <div className="mx-auto max-w-3xl space-y-16">
          {filmScenes.map((scene) => {
            const posterKey =
              scene.id === "infancia"
                ? "soledad"
                : scene.id === "primera-maquina"
                  ? "youtube"
                  : scene.id === "anos-despues"
                    ? "start"
                    : null;
            return (
              <article key={scene.id} className="border-paper/10 border-t pt-10">
                {scene.mode === "frames" && posterKey ? (
                  <div className="bg-ink relative mb-6 aspect-video overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/film/sequence/poster-${posterKey}.webp`}
                      alt=""
                      className="h-full w-full object-cover brightness-[0.75]"
                    />
                  </div>
                ) : null}
                <p className="text-glow text-xs tracking-[0.24em] uppercase">
                  {String(scene.index + 1).padStart(2, "0")} — {scene.chapter}
                </p>
                <h2 className="font-display text-paper mt-3 text-3xl">{scene.title}</h2>
                <div className="text-paper-muted mt-4 space-y-3">
                  {scene.body.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </div>
                {scene.quote ? (
                  <blockquote className="border-glow/50 text-ice/90 mt-4 border-l-2 pl-4 italic">
                    {scene.quote}
                  </blockquote>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section id={filmMeta.id} aria-label="Película — historia personal">
      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${Math.max(totalUnits * 120, 800)}vh` }}
      >
        <div
          ref={pinRef}
          className="film-letterbox film-vignette grain bg-ink relative h-svh w-full overflow-hidden"
        >
          {framesEnabled ? (
            <FilmFrameSequence
              localProgress={frameLocalProgress}
              active={framesActive}
              manifest={manifest}
              onCueSceneId={onCueSceneId}
            />
          ) : null}

          {stillBefore.map((scene) => (
            <FilmSceneLayer
              key={scene.id}
              scene={scene}
              isLogo={scene.visual.includes("logo")}
            />
          ))}

          {framesEnabled
            ? filmFrameScenes.map((scene) => (
                <FilmSceneLayer key={scene.id} scene={scene} captionOnly />
              ))
            : filmFrameScenes.map((scene) => (
                <FilmSceneLayer key={scene.id} scene={scene} />
              ))}

          {stillAfter.map((scene) => (
            <FilmSceneLayer
              key={scene.id}
              scene={scene}
              isLogo={scene.visual.includes("logo")}
            />
          ))}

          <FilmChrome progress={progress} />
        </div>
      </div>
      <p className="section-pad text-mist mx-auto max-w-7xl py-6 text-center text-sm">
        {filmMeta.endHint}
      </p>
    </section>
  );
}
