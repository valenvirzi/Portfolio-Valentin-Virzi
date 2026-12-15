import { content, site, type Locale } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";
import { ArrowUpIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { buttonStyles, ExternalLink } from "./ui";

export function Contact({ locale }: { locale: Locale }) {
  const c = content[locale];

  return (
    <section aria-labelledby="contact" className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <p className="font-mono text-xs tracking-wide text-subtle uppercase">{c.contact.eyebrow}</p>
        <h2 id="contact" className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight text-balance sm:text-4xl">
          {c.contact.title}
        </h2>
        <p className="mt-4 max-w-xl text-pretty text-muted">{c.contact.body}</p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
          <a href={`mailto:${site.email}`} className={`${buttonStyles.base} ${buttonStyles.primary} col-span-2`}>
            <MailIcon />
            {c.contact.email}
          </a>
          <CopyEmailButton
            email={site.email}
            label={c.hero.copyEmail}
            copiedLabel={c.hero.copied}
            className="col-span-2"
          />
          <a
            href={site.cv[locale]}
            download={site.cvDownloadName[locale]}
            className={`${buttonStyles.base} ${buttonStyles.secondary} col-span-2`}
          >
            <DownloadIcon className="text-subtle" />
            {c.hero.ctaCv}
          </a>
          <ExternalLink href={site.linkedin} className={`${buttonStyles.base} ${buttonStyles.ghost}`}>
            <LinkedInIcon />
            LinkedIn
          </ExternalLink>
          <ExternalLink href={site.github} className={`${buttonStyles.base} ${buttonStyles.ghost}`}>
            <GitHubIcon />
            GitHub
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const c = content[locale];

  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-3 py-6 font-mono text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {c.contact.rights}
        </p>
        <a
          href="#top"
          className="hit-44 inline-flex items-center gap-1.5 self-start transition-colors hover:text-fg sm:self-auto"
        >
          <ArrowUpIcon />
          {c.a11y.backToTop}
        </a>
      </div>
    </footer>
  );
}
