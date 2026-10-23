type MakerChromeProps = {
  progress: number;
  activeIndex: number;
  total: number;
  activeTag: string;
};

export function MakerChrome({
  progress,
  activeIndex,
  total,
  activeTag,
}: MakerChromeProps) {
  const label = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-30 p-4 sm:p-6 md:p-8"
      style={{
        bottom: "var(--safe-bottom)",
        height: "var(--maker-chrome-h)",
      }}
    >
      <div className="mx-auto flex h-full w-full max-w-md flex-col justify-end gap-3 sm:mx-0">
        <div className="flex items-baseline justify-between gap-4 text-xs tracking-[0.18em] uppercase">
          <span className="text-glow">{label}</span>
          <span className="text-mist truncate">{activeTag}</span>
        </div>
        <div
          className="bg-paper/15 h-[2px] w-full overflow-hidden rounded-full"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          aria-label="Progreso de proyectos"
        >
          <div
            className="from-glow-deep to-ice h-full origin-left bg-linear-to-r"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
          />
        </div>
      </div>
    </div>
  );
}
