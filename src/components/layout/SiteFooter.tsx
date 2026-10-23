import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="section-pad border-paper/10 border-t pt-10"
      style={{
        paddingBottom: "max(2.5rem, calc(var(--safe-bottom) + 1.5rem))",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-mist text-sm">
          © {year} {siteConfig.name} · {siteConfig.location}
        </p>
        <p className="text-mist-soft text-sm">
          Memoria personal — distinta al{" "}
          <a
            href={siteConfig.portfolioUrl}
            className="text-paper-muted decoration-glow/40 hover:text-glow underline underline-offset-4 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            portafolio profesional
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
