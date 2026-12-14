import { content, site, type Locale } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { buttonStyles, ExternalLink } from "./ui";

export function Contact({ locale }: { locale: Locale }) {
  const c = content[locale];

  return (
    <footer aria-labelledby="contact" className="border-t border-border">
      <div className="container-page py-20 sm:py-28">
        <p className="font-mono text-xs tracking-wide text-subtle uppercase">{c.contact.eyebrow}</p>
        <h2 id="contact" className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {c.contact.title}
        </h2>
        <p className="mt-4 max-w-xl text-muted">{c.contact.body}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${site.email}`} className={`${buttonStyles.base} ${buttonStyles.primary}`}>
            <MailIcon />
            {c.contact.email}
          </a>
          <CopyEmailButton email={site.email} label={c.hero.copyEmail} copiedLabel={c.hero.copied} />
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

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-3 py-6 font-mono text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · {c.contact.rights}
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
            <ArrowUpIcon />
            {c.a11y.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
