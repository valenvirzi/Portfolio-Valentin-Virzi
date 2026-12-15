import { content, type Locale, type TimelineEntry } from "@/data/portfolio";
import { SectionHeading } from "./ui";

function TimelineList({ items }: { items: TimelineEntry[] }) {
  return (
    <ol className="mt-4 divide-y divide-border border-y border-border md:mt-0">
      {items.map((item) => (
        <li key={`${item.when}-${item.what}`} className="grid gap-1 py-4 sm:grid-cols-[168px_1fr] sm:gap-6">
          <span className="font-mono text-xs leading-6 text-subtle">{item.when}</span>
          <div>
            <p className="text-sm font-medium text-pretty text-fg">{item.what}</p>
            <p className="mt-0.5 text-sm text-pretty text-subtle">{item.where}</p>
            {item.detail && <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted">{item.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function About({ locale }: { locale: Locale }) {
  const c = content[locale].about;

  return (
    <section aria-labelledby="about" className="container-page pt-20 pb-14 sm:pt-28 sm:pb-20">
      <SectionHeading id="about" eyebrow={c.eyebrow} title={c.title} />

      <div className="space-y-10 md:space-y-12">
        <div className="grid md:grid-cols-[180px_1fr] md:gap-8">
          <div className="hidden md:block" aria-hidden />
          <div className="max-w-2xl space-y-4 leading-relaxed text-pretty text-muted">
            {c.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-[180px_1fr] md:gap-8">
          <h3 className="font-mono text-xs tracking-wide text-subtle uppercase md:pt-4">{c.experienceLabel}</h3>
          <TimelineList items={c.experience} />
        </div>

        <div className="grid md:grid-cols-[180px_1fr] md:gap-8">
          <h3 className="font-mono text-xs tracking-wide text-subtle uppercase md:pt-4">{c.educationLabel}</h3>
          <TimelineList items={c.education} />
        </div>

        <div className="grid md:grid-cols-[180px_1fr] md:gap-8">
          <h3 className="font-mono text-xs tracking-wide text-subtle uppercase md:pt-4">{c.languages.label}</h3>
          <div className="mt-4 border-y border-border py-4 md:mt-0">
            <p className="text-sm font-medium text-pretty text-fg">{c.languages.what}</p>
            <p className="mt-0.5 text-sm text-pretty text-muted">{c.languages.where}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
