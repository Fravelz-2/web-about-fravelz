"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { filmFrameScenes, type FilmScene } from "@/content/film";

gsap.registerPlugin(ScrollTrigger);

type Ken = FilmScene["ken"];

function kenVars(ken: Ken) {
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
    if (caption) tl.to(caption, { y: 0, autoAlpha: 1, duration: fade * 1.4 }, start);
  }

  if (!isLast) {
    tl.to(layer, { autoAlpha: 0, duration: fade }, end - fade);
    if (caption) tl.to(caption, { y: -20, autoAlpha: 0, duration: fade }, end - fade);
  }

  if (kenEl) {
    const { from, to } = kenVars(scene.ken);
    gsap.set(kenEl, from);
    tl.fromTo(kenEl, from, { ...to, duration: end - start }, start);
  }
}

type Options = {
  pinRef: RefObject<HTMLDivElement | null>;
  trackRef: RefObject<HTMLDivElement | null>;
  reduced: boolean;
  framesEnabled: boolean;
  frameUnits: number;
  totalUnits: number;
  stillBefore: FilmScene[];
  stillAfter: FilmScene[];
  onProgress: (p: number) => void;
};

export function useFilmScroll({
  pinRef,
  trackRef,
  reduced,
  framesEnabled,
  frameUnits,
  totalUnits,
  stillBefore,
  stillAfter,
  onProgress,
}: Options) {
  useLayoutEffect(() => {
    if (reduced) return;

    let killed = false;
    let trigger: ScrollTrigger | null = null;
    let tl: gsap.core.Timeline | null = null;
    let tries = 0;

    const setup = () => {
      if (killed) return;
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!pin || !track) {
        if (tries++ < 20) requestAnimationFrame(setup);
        return;
      }

      // Kill previous attempts (Strict Mode / HMR)
      trigger?.kill();
      tl?.kill();

      const titleEl = pin.querySelector('[data-film-scene="title"]');
      if (titleEl) gsap.set(titleEl, { autoAlpha: 1 });

      tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          // scrub numérico evita el “atasco” de scrub:true con rueda/trackpad
          scrub: 0.35,
          pin,
          pinSpacing: true,
          anticipatePin: 0,
          invalidateOnRefresh: true,
          fastScrollEnd: true,
          onUpdate: (self) => onProgress(self.progress),
        },
      });
      trigger = tl.scrollTrigger ?? null;

      const fadeUnit = 0.08 / Math.max(totalUnits, 1);
      let cursor = 0;

      stillBefore.forEach((scene, i) => {
        const start = cursor / totalUnits;
        const end = (cursor + 1) / totalUnits;
        scheduleStillScene(tl!, pin, scene, start, end, fadeUnit, i === 0, false);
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
          scheduleStillScene(tl!, pin, scene, start, end, fadeUnit, false, false);
          cursor += 1;
        });
      }

      stillAfter.forEach((scene, i) => {
        const start = cursor / totalUnits;
        const end = (cursor + 1) / totalUnits;
        scheduleStillScene(
          tl!,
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

      ScrollTrigger.refresh();
    };

    setup();
    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 500);

    return () => {
      killed = true;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      trigger?.kill();
      tl?.kill();
    };
  }, [
    reduced,
    framesEnabled,
    frameUnits,
    totalUnits,
    stillBefore,
    stillAfter,
    pinRef,
    trackRef,
    onProgress,
  ]);
}
