import { connect } from "@/content/site";
import { siteConfig } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { MagneticLink } from "@/components/ui/MagneticLink";

export function ConnectFeature() {
  return (
    <Section
      id={connect.id}
      eyebrow="Puerta abierta"
      title={connect.title}
      lead={connect.lead}
      className="pb-24 md:pb-32"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6" data-reveal>
        <MagneticLink
          href={`mailto:${siteConfig.email}`}
          className="w-full max-w-full justify-center text-center break-all sm:w-auto sm:justify-start sm:text-left sm:break-normal"
        >
          {connect.emailLabel}: {siteConfig.email}
        </MagneticLink>
        <MagneticLink
          href={siteConfig.github}
          external
          className="w-full justify-center sm:w-auto sm:justify-start"
        >
          {connect.githubLabel}
        </MagneticLink>
        <span className="border-paper/20 bg-paper/5 text-paper inline-flex w-full max-w-full items-center justify-center rounded-full border px-6 py-3 text-sm font-medium select-all sm:w-auto sm:justify-start">
          {connect.discordLabel}: {siteConfig.discord}
        </span>
        <MagneticLink
          href={siteConfig.portfolioUrl}
          external
          className="w-full justify-center sm:w-auto sm:justify-start"
        >
          {connect.portfolioLabel}
        </MagneticLink>
      </div>
      <p className="text-mist mt-6 text-sm" data-reveal>
        {connect.portfolioHint}
      </p>
      <p
        className="font-display text-paper mt-12 text-xl sm:mt-16 sm:text-2xl md:text-3xl"
        data-reveal
      >
        {connect.closing}
      </p>
    </Section>
  );
}
