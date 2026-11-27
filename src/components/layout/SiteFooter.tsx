import Image from "next/image";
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
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="size-8 rounded-md"
          />
          <div>
            <p className="text-paper text-sm font-medium">{siteConfig.name}</p>
            <p className="text-mist text-xs">
              © {year} · {siteConfig.location}
            </p>
          </div>
        </div>
        <p className="text-mist-soft max-w-md text-sm">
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
