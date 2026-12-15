import { content, site, type Locale } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";
import { ArrowRightIcon, DownloadIcon, LinkedInIcon } from "./icons";
import { buttonStyles, ExternalLink } from "./ui";

export function Hero({ locale }: { locale: Locale }) {
  const c = content[locale].hero;

  return (
    <section aria-labelledby="hero-title" className="container-page pt-12 pb-6 sm:pt-16 sm:pb-8">
      <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
        <span className="relative flex size-2" aria-hidden>
          <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2 rounded-full bg-accent" />
        </span>
        {c.status}
      </p>

      <h1 id="hero-title" className="mt-8 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        {site.name}{" "}
        <span className="mt-2 block text-3xl text-balance hyphens-auto wrap-break-word text-muted sm:mt-3 sm:text-5xl">{c.role}</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{c.lede}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href="#projects" className={`${buttonStyles.base} ${buttonStyles.primary}`}>
          {c.ctaProjects}
          <ArrowRightIcon />
        </a>
        <a href={site.cv[locale]} download={site.cvDownloadName[locale]} className={`${buttonStyles.base} ${buttonStyles.secondary}`}>
          <DownloadIcon className="text-subtle" />
          {c.ctaCv}
        </a>

        <span className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden />

        <div className="flex flex-wrap items-center gap-2">
          <ExternalLink href={site.linkedin} className={buttonStyles.icon} aria-label="LinkedIn">
            <LinkedInIcon />
          </ExternalLink>
          <CopyEmailButton email={site.email} label={c.copyEmail} copiedLabel={c.copied} className="h-auto min-h-10 max-w-full py-1.5" />
        </div>
      </div>

      <p className="mt-8 font-mono text-xs text-subtle">{c.location}</p>
    </section>
  );
}
