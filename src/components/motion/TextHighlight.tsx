"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type TextHighlightProps = {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "em" | "strong";
};

export function TextHighlight({
  children,
  className,
  as: Tag = "span",
}: TextHighlightProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.dataset.active = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset.active = "true";
          el.classList.add("is-on");
          observer.disconnect();
        }
      },
      { threshold: 0.6, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} className={cn("ink-highlight", className)}>
      {children}
    </Tag>
  );
}
