"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type MagneticLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

export function MagneticLink({ href, children, className, external }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
    };

    const onLeave = () => {
      el.style.transform = "translate(0, 0)";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      className={cn(
        "border-paper/20 bg-paper/5 text-paper hover:border-ember/60 hover:bg-ember/10 inline-flex max-w-full items-center justify-center rounded-full border px-6 py-3 text-sm font-medium transition-[border-color,background,letter-spacing,transform] duration-300 hover:tracking-wide",
        className,
      )}
      style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : undefined)}
    >
      {children}
    </a>
  );
}
