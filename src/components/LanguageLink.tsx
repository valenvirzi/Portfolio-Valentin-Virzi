"use client";

import type { MouseEvent, ReactNode } from "react";

const SECTION_IDS = ["projects", "stack", "about", "contact"];

/**
 * A plain link to the other locale's static page. With JS, it carries the
 * section you're reading across, so switching language doesn't jump to the top.
 */
export function LanguageLink({
  href,
  lang,
  label,
  className,
  children,
}: {
  href: string;
  lang: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const fold = window.innerHeight / 3;
    let current: string | undefined;
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= fold) current = id;
    }
    if (current) e.currentTarget.href = `${href}#${current}`;
  };

  return (
    <a href={href} hrefLang={lang} lang={lang} aria-label={label} className={className} onClick={onClick}>
      {children}
    </a>
  );
}
