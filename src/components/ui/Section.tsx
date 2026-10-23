import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className,
  ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel ?? title}
      className={cn(
        "section-pad relative scroll-mt-[calc(var(--header-height)+1rem)] py-24 md:py-32",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 max-w-3xl md:mb-16">
          {eyebrow ? (
            <p className="text-glow mb-3 text-xs font-medium tracking-[0.22em] uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-display text-paper text-4xl leading-[1.1] tracking-tight text-balance md:text-5xl lg:text-6xl">
            {title}
          </h2>
          {lead ? (
            <p className="text-paper-muted mt-5 max-w-2xl text-lg text-pretty md:text-xl">
              {lead}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
