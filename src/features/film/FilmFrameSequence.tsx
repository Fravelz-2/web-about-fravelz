"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { cueForFrame, frameUrl, type FilmFrameManifest } from "@/content/film";

const PRELOAD_RADIUS = 30;

type FilmFrameSequenceProps = {
  /** 0–1 progress within the frame arc only */
  localProgress: number;
  /** Whether the frame layer should be visible */
  active: boolean;
  manifest: FilmFrameManifest | null;
  onCueSceneId?: (sceneId: string | null) => void;
  canvasRef?: RefObject<HTMLCanvasElement | null>;
};

function drawCover(
  ctx: CanvasRenderingContext2D,
  bitmap: ImageBitmap,
  cw: number,
  ch: number,
) {
  const iw = bitmap.width;
  const ih = bitmap.height;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) / 2;
  const dy = (ch - dh) / 2;
  ctx.drawImage(bitmap, dx, dy, dw, dh);
}

export function FilmFrameSequence({
  localProgress,
  active,
  manifest,
  onCueSceneId,
  canvasRef: externalCanvasRef,
}: FilmFrameSequenceProps) {
  const internalRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = externalCanvasRef ?? internalRef;
  const cacheRef = useRef<Map<number, ImageBitmap>>(new Map());
  const inflightRef = useRef<Map<number, Promise<ImageBitmap | null>>>(new Map());
  const lastFrameRef = useRef(-1);
  const lastCueRef = useRef<string | null>(null);
  const [readyKey, setReadyKey] = useState<string | null>(null);

  const frameCount = manifest?.frameCount ?? 0;
  const manifestKey = manifest
    ? `${manifest.basePath}:${manifest.frameCount}:${manifest.provisional ? 1 : 0}`
    : null;
  const bootstrapped = Boolean(manifestKey && readyKey === manifestKey);

  const loadFrame = async (
    m: FilmFrameManifest,
    index: number,
  ): Promise<ImageBitmap | null> => {
    if (index < 1 || index > m.frameCount) return null;
    const cached = cacheRef.current.get(index);
    if (cached) return cached;

    const inflight = inflightRef.current.get(index);
    if (inflight) return inflight;

    const promise = (async () => {
      try {
        const res = await fetch(frameUrl(m, index));
        if (!res.ok) return null;
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        cacheRef.current.set(index, bitmap);
        return bitmap;
      } catch {
        return null;
      } finally {
        inflightRef.current.delete(index);
      }
    })();

    inflightRef.current.set(index, promise);
    return promise;
  };

  const pruneCache = (center: number) => {
    const cache = cacheRef.current;
    for (const key of cache.keys()) {
      if (Math.abs(key - center) > PRELOAD_RADIUS + 8) {
        cache.get(key)?.close();
        cache.delete(key);
      }
    }
  };

  const ensureWindow = (m: FilmFrameManifest, center: number) => {
    const start = Math.max(1, center - PRELOAD_RADIUS);
    const end = Math.min(m.frameCount, center + PRELOAD_RADIUS);
    for (let i = start; i <= end; i++) {
      void loadFrame(m, i);
    }
    pruneCache(center);
  };

  useEffect(() => {
    if (!manifest || !manifestKey) return;
    let cancelled = false;
    const cache = cacheRef.current;
    void (async () => {
      await loadFrame(manifest, 1);
      if (cancelled) return;
      ensureWindow(manifest, 1);
      lastFrameRef.current = -1;
      setReadyKey(manifestKey);
    })();
    return () => {
      cancelled = true;
      for (const bmp of cache.values()) bmp.close();
      cache.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manifest, manifestKey]);

  useLayoutEffect(() => {
    if (!manifest || !bootstrapped || frameCount < 1) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const idx = Math.min(
      frameCount,
      Math.max(1, Math.round(localProgress * (frameCount - 1)) + 1),
    );

    const cue = cueForFrame(manifest.cues, idx);
    const cueId = cue?.sceneId ?? null;
    if (cueId !== lastCueRef.current) {
      lastCueRef.current = cueId;
      onCueSceneId?.(cueId);
    }

    if (idx === lastFrameRef.current) return;
    lastFrameRef.current = idx;
    ensureWindow(manifest, idx);

    const paint = (bitmap: ImageBitmap) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const cw = Math.max(1, Math.floor(rect.width * dpr));
      const ch = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#050a18";
      ctx.fillRect(0, 0, cw, ch);
      drawCover(ctx, bitmap, cw, ch);
    };

    const cached = cacheRef.current.get(idx);
    if (cached) {
      paint(cached);
      return;
    }

    void loadFrame(manifest, idx).then((bmp) => {
      if (bmp && lastFrameRef.current === idx) paint(bmp);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localProgress, manifest, frameCount, onCueSceneId, canvasRef, bootstrapped]);

  return (
    <div
      className="pointer-events-none absolute inset-0"
      data-film-frames
      data-film-frames-active={active ? "true" : "false"}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="from-ink via-ink/40 to-ink/15 absolute inset-0 bg-linear-to-t" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,color-mix(in_oklab,var(--glow)_12%,transparent),transparent_55%)]" />
    </div>
  );
}
