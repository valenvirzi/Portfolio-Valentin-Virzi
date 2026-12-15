import { content, stack, t, type Locale } from "@/data/portfolio";
import { SectionHeading, Tag } from "./ui";

export function Stack({ locale }: { locale: Locale }) {
  const c = content[locale].stack;

  return (
    <section aria-labelledby="stack" className="border-y border-border bg-surface/40">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading id="stack" eyebrow={c.eyebrow} title={c.title} intro={c.intro} />

        <div className="grid overflow-hidden rounded-xl border border-border sm:grid-cols-2">
          {stack.map((group, i) => (
            <div
              key={group.id}
              className={`bg-surface p-5 sm:p-6 ${i > 0 ? "border-t border-border" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""}`}
            >
              <h3 className="text-sm font-medium text-fg">{t(group.label, locale)}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const text = typeof item === "string" ? item : t(item, locale);
                  return <Tag key={text}>{text}</Tag>;
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
