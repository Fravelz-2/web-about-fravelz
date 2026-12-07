"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/content/film";
import { cn } from "@/lib/cn";
import { BrandSwitch } from "./brand";

/** Línea bajo cada enlace del menú: crece con hover y foco (como en ayudando-ando). */
const navUnderline =
  "bg-glow pointer-events-none absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 transition-[width] duration-300 ease-out group-hover:w-[calc(100%-0.5rem)] group-focus-visible:w-[calc(100%-0.5rem)]";

export function SiteHeader() {
  const pathname = usePathname();
  const isCurrent = (id: string) => pathname === `/${id}`;
  const onTools = pathname === "/" || pathname.startsWith("/herramientas");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
      e.currentTarget.querySelectorAll<HTMLAnchorElement>("a[data-nav-link]"),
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
        <BrandSwitch />

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Secciones"
          onKeyDown={onNavKeyDown}
        >
          <Link
            href="/"
            data-nav-link
            className={cn(
              "group relative rounded-full px-3 py-1.5 text-sm transition-[color,letter-spacing,background] duration-300 hover:tracking-wide",
              onTools ? "text-glow" : "text-paper-muted hover:text-paper",
            )}
            aria-current={onTools ? "page" : undefined}
          >
            Inicio
            <span
              aria-hidden
              className={cn(navUnderline, onTools && "w-[calc(100%-0.5rem)]")}
            />
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={`/${item.id}`}
              data-nav-link
              className={cn(
                "group relative rounded-full px-3 py-1.5 text-sm transition-[color,letter-spacing,background] duration-300 hover:tracking-wide",
                isCurrent(item.id)
                  ? "text-glow"
                  : "text-paper-muted hover:text-paper",
              )}
              aria-current={isCurrent(item.id) ? "page" : undefined}
            >
              {item.label}
              <span
                aria-hidden
                className={cn(
                  navUnderline,
                  isCurrent(item.id) && "w-[calc(100%-0.5rem)]",
                )}
              />
            </Link>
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
          <Link
            href="/"
            data-nav-link
            className={cn(
              "rounded-xl px-3 py-3 text-base",
              onTools ? "text-glow" : "text-paper",
            )}
            onClick={() => setOpen(false)}
          >
            Inicio
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={`/${item.id}`}
              data-nav-link
              className={cn(
                "rounded-xl px-3 py-3 text-base",
                isCurrent(item.id) ? "text-glow" : "text-paper",
              )}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
