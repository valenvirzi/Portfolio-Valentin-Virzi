import type { AnchorHTMLAttributes, ReactNode } from "react";

/** Shared class recipes so every button/link looks and focuses the same. */
export const buttonStyles = {
  base: "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-150 select-none",
  primary: "bg-accent text-accent-fg hover:opacity-90",
  secondary:
    "border border-border-strong bg-surface text-fg hover:border-subtle hover:bg-surface-2",
  ghost: "text-muted hover:bg-surface-2 hover:text-fg",
  icon: "inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors duration-150 hover:border-border-strong hover:text-fg",
} as const;

export function ExternalLink({
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[0.72rem] leading-5 text-muted">
      {children}
    </li>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="mb-10 grid gap-3 md:mb-12 md:grid-cols-[180px_1fr] md:gap-8">
      <p className="font-mono text-xs tracking-wide text-subtle uppercase md:pt-1.5">
        {eyebrow}
      </p>
      <div>
        <h2 id={id} className="text-2xl font-semibold tracking-tight text-balance text-fg sm:text-3xl">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-xl text-pretty text-muted">{intro}</p>}
      </div>
    </header>
  );
}
