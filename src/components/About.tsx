import { content, type Locale } from "@/data/portfolio";
import { SectionHeading } from "./ui";

export function About({ locale }: { locale: Locale }) {
  const c = content[locale].about;

  return (
    <section aria-labelledby="about" className="container-page pt-20 pb-14 sm:pt-28 sm:pb-20">
      <SectionHeading id="about" eyebrow={c.eyebrow} title={c.title} />

      <div className="grid gap-12 md:grid-cols-[180px_1fr] md:gap-8">
        <div className="hidden md:block" aria-hidden />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="space-y-4 leading-relaxed text-pretty text-muted">
            {c.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-wide text-subtle uppercase">{c.timelineLabel}</h3>
            <ol className="mt-4 divide-y divide-border border-y border-border">
              {c.timeline.map((item) => (
                <li key={item.what} className="grid gap-1 py-4 sm:grid-cols-[110px_1fr] sm:gap-4">
                  <span className="font-mono text-xs leading-6 text-subtle">{item.when}</span>
                  <div>
                    <p className="text-sm font-medium text-pretty text-fg">{item.what}</p>
                    <p className="mt-0.5 text-sm text-pretty text-muted">{item.where}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="mt-8 font-mono text-xs tracking-wide text-subtle uppercase">{c.languages.label}</h3>
            <div className="mt-4 border-y border-border py-4">
              <p className="text-sm font-medium text-pretty text-fg">{c.languages.what}</p>
              <p className="mt-0.5 text-sm text-pretty text-muted">{c.languages.where}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
