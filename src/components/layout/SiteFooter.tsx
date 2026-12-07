import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { BrandLogo, BrandNames } from "@/components/layout/brand";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { navItems } from "@/content/film";
import { siteConfig } from "@/lib/site";

const toolLinks = [
  { href: "/herramientas/pomodoro", label: "Pomodoro" },
  { href: "/herramientas/temporizador", label: "Temporizador" },
  { href: "/herramientas/hora", label: "Hora mundial" },
] as const;

const linkClass =
  "text-mist hover:text-glow focus-visible:text-glow inline-flex cursor-pointer items-center gap-2 text-sm transition-colors";

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-paper-muted text-xs font-semibold tracking-[0.18em] uppercase">
        {title}
      </h2>
      <ul className="mt-4 space-y-3">{children}</ul>
    </nav>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="section-pad border-paper/10 relative overflow-hidden border-t pt-14"
      style={{
        paddingBottom: "max(2rem, calc(var(--safe-bottom) + 1.25rem))",
      }}
    >
      <div
        aria-hidden
        className="via-glow/60 pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <BrandLogo size={40} />
              <BrandNames className="text-paper text-lg font-medium" />
            </div>
            <p className="text-mist mt-4 text-sm leading-relaxed">
              Memoria personal de Fravelz: una película de scroll, proyectos,
              valores y el plan de 9 fases de vida.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="border-glow/40 text-paper hover:bg-glow/15 hover:border-glow mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors"
            >
              <Icon name="lucide:mail" size={16} />
              Escríbeme
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <Column title="Explorar">
              <li>
                <Link href="/" className={linkClass}>
                  Inicio
                </Link>
              </li>
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link href={`/${item.id}`} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </Column>

            <Column title="Herramientas">
              {toolLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </Column>

            <div className="col-span-2 sm:col-span-1">
              <Column title="Contacto">
                <li>
                  <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                    <Icon name="lucide:mail" size={16} />
                    Correo
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <Icon name="lucide:github" size={16} />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <Icon name="lucide:briefcase" size={16} />
                    Portafolio
                  </a>
                </li>
              </Column>
            </div>
          </div>
        </div>

        <div
          aria-hidden
          className="text-paper/[0.04] pointer-events-none mt-14 text-center font-black tracking-tighter whitespace-nowrap select-none"
          style={{ fontSize: "clamp(3.5rem, 17vw, 14rem)", lineHeight: 0.85 }}
        >
          FRAVELZ
        </div>

        <div className="border-paper/10 mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-mist text-xs">
            © <CurrentYear initial={year} /> Fravelz · {siteConfig.location}
          </p>
          <a
            href="#main-content"
            className="text-mist hover:text-glow inline-flex cursor-pointer items-center gap-1.5 text-xs transition-colors"
          >
            Volver arriba
            <Icon name="lucide:arrow-up" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
