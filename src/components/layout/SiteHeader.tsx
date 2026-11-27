"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navItems } from "@/content/film";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevOverflow;
    };
  }, [open]);
  const onNavKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const links = Array.from(
      e.currentTarget.querySelectorAll<HTMLAnchorElement>("a[href^='#']"),
    );
    if (!links.length) return;
    const idx = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      links[(idx + 1 + links.length) % links.length]?.focus();
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      links[(idx - 1 + links.length) % links.length]?.focus();
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500",
        scrolled
          ? "border-paper/10 bg-ink/75 border-b backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
      style={{ paddingTop: "var(--safe-top)" }}
    >
      <div className="section-pad mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4">
        <a
          href="#pelicula"
          className="font-display text-paper hover:text-glow inline-flex items-center gap-2.5 text-lg tracking-tight transition-colors"
        >
          <Image
            src="/logo.png"
            alt=""
            width={28}
            height={28}
            className="size-7 rounded-md"
            priority
          />
          Fravelz
        </a>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Secciones"
          onKeyDown={onNavKeyDown}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm transition-[color,letter-spacing,background] duration-300 hover:tracking-wide",
                active === item.id
                  ? "bg-paper/8 text-glow"
                  : "text-paper-muted hover:text-paper",
              )}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="border-paper/15 text-paper inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-paper/10 bg-ink/95 border-t backdrop-blur-xl md:hidden"
      >
        <nav
          className="section-pad flex flex-col gap-1 py-4"
          aria-label="Secciones móvil"
          onKeyDown={onNavKeyDown}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "rounded-xl px-3 py-3 text-base",
                active === item.id ? "bg-paper/8 text-glow" : "text-paper",
              )}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
