"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const tools = [
  { href: "/", label: "Fases" },
  { href: "/herramientas/pomodoro", label: "Pomodoro" },
  { href: "/herramientas/temporizador", label: "Temporizador" },
  { href: "/herramientas/hora", label: "Hora mundial" },
] as const;

export function ToolsNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Herramientas" className="section-pad">
      <ul className="mx-auto flex max-w-5xl flex-wrap gap-2 px-0 md:px-6">
        {tools.map((tool) => {
          const active = pathname === tool.href;
          return (
            <li key={tool.href}>
              <Link
                href={tool.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex rounded-full border px-4 py-1.5 text-sm transition-colors",
                  active
                    ? "border-glow/50 bg-glow/15 text-paper"
                    : "border-paper/10 text-paper-muted hover:border-paper/25 hover:text-paper",
                )}
              >
                {tool.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
