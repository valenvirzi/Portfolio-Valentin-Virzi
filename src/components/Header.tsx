import { content, locales, site, type Locale } from "@/data/portfolio";
import { LanguageLink } from "./LanguageLink";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale }: { locale: Locale }) {
  const c = content[locale];
  const links = [
    { href: "#projects", label: c.nav.projects },
    { href: "#stack", label: c.nav.stack },
    { href: "#about", label: c.nav.about },
    { href: "#contact", label: c.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="container-page flex min-h-14 flex-wrap items-center justify-between gap-x-4">
        <a
          href="#top"
          className="hit-44 font-mono text-sm font-medium tracking-tight text-fg"
        >
          {site.wordmark}
          <span className="text-accent" aria-hidden>
            _
          </span>
          <span className="sr-only"> ({site.name})</span>
        </a>

        <div className="flex flex-wrap items-center justify-end gap-1 sm:gap-2">
          <nav aria-label={c.a11y.primaryNav} className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <span className="mx-1 hidden h-5 w-px bg-border md:block" aria-hidden />

          {/* Language switch: plain links to statically generated routes. */}
          <div className="flex items-center font-mono text-xs" lang="en">
            {locales.map((l, i) => (
              <span key={l} className="flex items-center">
                {i > 0 && <span className="px-0.5 text-subtle" aria-hidden>|</span>}
                {l === locale ? (
                  <span aria-current="true" className="px-2 py-3 text-fg">
                    {l.toUpperCase()}
                  </span>
                ) : (
                  <LanguageLink
                    href={`/${l}`}
                    lang={l}
                    label={`${l.toUpperCase()}: ${c.a11y.switchLang}`}
                    className="rounded px-2.5 py-3 text-subtle transition-colors hover:text-fg"
                  >
                    {l.toUpperCase()}
                  </LanguageLink>
                )}
              </span>
            ))}
          </div>

          <ThemeToggle toLight={c.a11y.themeToLight} toDark={c.a11y.themeToDark} />

          <a
            href={site.cv[locale]}
            download={site.cvDownloadName[locale]}
            className="ml-1 hidden h-9 items-center rounded-md border border-border-strong px-3 text-xs font-medium text-fg transition-colors hover:bg-surface-2 sm:inline-flex"
          >
            {c.nav.cv}
          </a>
        </div>
      </div>

      {/* Mobile: anchor links on a second, scrollable row. */}
      <nav aria-label={c.a11y.primaryNav} className="border-t border-border md:hidden">
        <ul className="container-page flex overflow-x-auto [scrollbar-width:none] min-[360px]:gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block px-1.5 py-3 text-sm whitespace-nowrap text-muted hover:text-fg min-[360px]:px-2">
                {l.label}
              </a>
            </li>
          ))}
          <li className="ml-auto sm:hidden">
            <a
              href={site.cv[locale]}
              download={site.cvDownloadName[locale]}
              className="block px-1.5 py-3 text-sm font-medium whitespace-nowrap text-fg min-[360px]:px-2"
            >
              {c.nav.cv}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
