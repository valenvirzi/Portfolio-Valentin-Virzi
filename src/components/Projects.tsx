import { content, projects, site, t, type Locale, type Project } from "@/data/portfolio";
import { BrowserFrame } from "./BrowserFrame";
import { ArrowUpRightIcon, GitHubIcon, LockIcon } from "./icons";
import { buttonStyles, ExternalLink, SectionHeading, Tag } from "./ui";

export function Projects({ locale }: { locale: Locale }) {
  const c = content[locale].projects;
  const [first, ...rest] = projects;
  // Bento: the featured project spans the full row; an odd last card does too.
  const lastIsWide = rest.length % 2 === 1;

  return (
    <section aria-labelledby="projects" className="container-page pt-14 pb-20 sm:pt-12 sm:pb-28">
      <SectionHeading id="projects" eyebrow={c.eyebrow} title={c.title} intro={c.intro} />

      <ul className="grid gap-5 md:grid-cols-2">
        {first && (
          <li className="min-w-0 md:col-span-2">
            <ProjectCard project={first} locale={locale} wide priority />
          </li>
        )}
        {rest.map((p, i) => {
          const wide = lastIsWide && i === rest.length - 1;
          return (
            <li key={p.id} className={`min-w-0 ${wide ? "md:col-span-2" : ""}`}>
              <ProjectCard project={p} locale={locale} wide={wide} />
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex justify-end">
        <ExternalLink
          href={site.github}
          className="group hit-44 inline-flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-fg"
        >
          {c.more}
          <ArrowUpRightIcon className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
        </ExternalLink>
      </div>
    </section>
  );
}

function ProjectCard({
  project: p,
  locale,
  wide = false,
  priority = false,
}: {
  project: Project;
  locale: Locale;
  wide?: boolean;
  priority?: boolean;
}) {
  const c = content[locale].projects;
  const titleId = `project-${p.id}`;
  const title = t(p.title, locale);

  return (
    <article
      aria-labelledby={titleId}
      className={`group flex h-full min-w-0 flex-col gap-6 rounded-xl border border-border bg-surface p-4 transition-colors duration-200 hover:border-border-strong sm:p-5 ${
        wide ? "md:grid md:grid-cols-[1.15fr_1fr] md:items-start md:gap-8" : ""
      }`}
    >
      <BrowserFrame
        domain={p.domain}
        image={p.image}
        mobileImage={p.mobileImage}
        mobileVideo={p.mobileVideo}
        videoLabels={{ pause: c.pauseVideo, play: c.playVideo }}
        alt={t(p.summary, locale)}
        priority={priority}
        wide={wide}
      />

      <div className="flex min-w-0 flex-1 flex-col px-1 pb-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.72rem] text-subtle">
          <span>{t(p.role, locale)}</span>
          {p.featured &&
            (p.productionUrl ? (
              <span className="inline-flex items-center gap-2">
                <ExternalLink
                  href={p.productionUrl}
                  className="hit-44 inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent-soft px-2 py-px text-accent transition-colors hover:border-accent/60"
                >
                  {c.featured}
                  <ArrowUpRightIcon className="size-3" />
                  <span className="sr-only">: {title} ({c.productionNote})</span>
                </ExternalLink>
                <span aria-hidden>{c.productionNote}</span>
              </span>
            ) : (
              <span className="rounded-full border border-accent/30 bg-accent-soft px-2 py-px text-accent">
                {c.featured}
              </span>
            ))}
        </div>

        <h3 id={titleId} className="mt-2 text-lg font-semibold tracking-tight text-fg">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{t(p.summary, locale)}</p>

        <dl className="mt-5 space-y-4 text-sm leading-relaxed">
          <div>
            <dt className="font-mono text-[0.7rem] tracking-wide text-subtle uppercase">{c.problem}</dt>
            <dd className="mt-1 text-muted">{t(p.problem, locale)}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.7rem] tracking-wide text-subtle uppercase">{c.solution}</dt>
            <dd className="mt-1">
              <ul className="space-y-1.5">
                {t(p.solution, locale).map((s) => (
                  <li key={s} className="flex gap-2.5 text-muted">
                    <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={c.stackLabel}>
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm">
          {p.liveUrl && (
            <ExternalLink
              href={p.liveUrl}
              className={
                p.featured
                  ? `${buttonStyles.base} ${buttonStyles.secondary}`
                  : "hit-44 inline-flex items-center gap-1.5 font-medium text-fg underline-offset-4 hover:underline"
              }
            >
              {c.live}
              <ArrowUpRightIcon className="text-accent" />
              <span className="sr-only">: {title}</span>
            </ExternalLink>
          )}
          {p.sourceUrl ? (
            <ExternalLink
              href={p.sourceUrl}
              className="hit-44 inline-flex items-center gap-1.5 text-muted underline-offset-4 hover:text-fg hover:underline"
            >
              <GitHubIcon className="size-3.5" />
              {c.source}
              <span className="sr-only">: {title}</span>
            </ExternalLink>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-subtle">
              <LockIcon className="size-3.5" />
              {c.privateRepo}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
