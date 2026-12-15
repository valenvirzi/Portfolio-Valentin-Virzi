import { content, locales, site } from "@/data/portfolio";

/** Shared by both 404 pages. The locale is unknown here, so both languages are shown. */
export function NotFoundView() {
  return (
    <main className="container-page flex min-h-dvh flex-col justify-center py-20">
      <p className="font-mono text-sm font-medium tracking-tight text-fg">
        {site.wordmark}
        <span className="text-accent" aria-hidden>
          _
        </span>
      </p>
      <div className="mt-10 space-y-8">
        {locales.map((l) => (
          <div key={l} lang={l}>
            <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              {content[l].notFound.title}
            </h1>
            <a
              href={`/${l}`}
              className="mt-2 inline-block rounded-md py-2 text-sm text-accent underline underline-offset-4"
            >
              {content[l].notFound.home}
            </a>
          </div>
        ))}
      </div>
    </main>
  );
}
