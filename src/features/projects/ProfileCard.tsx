import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import type { MakerChapter } from "@/content/projects";

const linkClass =
  "border-paper/15 text-paper hover:border-glow hover:text-glow focus-visible:border-glow inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors";

export function ProfileImage({
  profile,
  className,
  sizes,
}: {
  profile: MakerChapter;
  className?: string;
  sizes: string;
}) {
  return (
    <div
      className={`bg-ink relative w-full overflow-hidden ${className ?? "aspect-video"}`}
    >
      <Image
        src={profile.image}
        alt={profile.imageAlt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

export function ProfileStack({ stack }: { stack: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
      {stack.map((tech) => (
        <li
          key={tech}
          className="border-paper/10 text-mist rounded-full border px-3 py-1 text-xs"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

export function ProfileLinks({ profile }: { profile: MakerChapter }) {
  const isGithubSite = profile.siteUrl?.includes("github.com");
  return (
    <div className="flex flex-wrap items-center gap-3">
      {profile.siteUrl ? (
        <a
          href={profile.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <Icon
            name={isGithubSite ? "lucide:github" : "lucide:external-link"}
            size={16}
          />
          {isGithubSite ? "Ver perfil" : "Ver sitio"}
        </a>
      ) : null}
      {profile.repoUrl ? (
        <a
          href={profile.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <Icon name="lucide:github" size={16} />
          Repositorio
        </a>
      ) : null}
      {profile.status ? (
        <span className="text-mist inline-flex items-center gap-2 text-sm">
          <span className="bg-glow size-2 rounded-full" aria-hidden />
          {profile.status}
        </span>
      ) : null}
    </div>
  );
}

/** Versión estática (movimiento reducido). */
export function ProfileCard({ profile }: { profile: MakerChapter }) {
  return (
    <article
      id={profile.id}
      className="border-paper/10 bg-ink-soft/40 flex flex-col overflow-hidden rounded-2xl border"
    >
      <ProfileImage
        profile={profile}
        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-glow text-xs font-medium tracking-[0.2em] uppercase">
          {profile.tag}
        </p>
        <h3 className="text-paper mt-2 text-2xl font-semibold">{profile.title}</h3>
        <p className="text-mist mt-1 font-mono text-xs">{profile.repo}</p>
        <p className="text-paper-muted mt-4 flex-1 text-sm leading-relaxed">
          {profile.summary}
        </p>
        <div className="mt-5">
          <ProfileStack stack={profile.stack} />
        </div>
        <div className="mt-6">
          <ProfileLinks profile={profile} />
        </div>
      </div>
    </article>
  );
}
