---
name: Valentín Virzi — Portfolio
description: A quiet, bilingual record of shipped web work for remote frontend and full-stack hiring.
colors:
  ink-bg: "#0a0a0b"
  ink-surface: "#111113"
  ink-surface-raised: "#17171a"
  ink-border: "#222226"
  ink-border-strong: "#2e2e33"
  ink-fg: "#f4f4f5"
  ink-muted: "#a1a1aa"
  ink-subtle: "#86868f"
  signal-emerald: "#34d399"
  signal-emerald-ink: "#052e1c"
  paper-bg: "#fafafa"
  paper-surface: "#ffffff"
  paper-surface-raised: "#f4f4f5"
  paper-border: "#e4e4e7"
  paper-border-strong: "#d4d4d8"
  paper-fg: "#09090b"
  paper-muted: "#52525b"
  paper-subtle: "#71717a"
  signal-emerald-deep: "#047857"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  body-small:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: "0.025em"
  tag:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.25rem
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  page-gutter-mobile: "20px"
  page-gutter: "32px"
  card-gap: "20px"
  section-y-mobile: "80px"
  section-y: "112px"
components:
  button-primary:
    backgroundColor: "{colors.signal-emerald}"
    textColor: "{colors.signal-emerald-ink}"
    typography: "{typography.body-small}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-fg}"
    typography: "{typography.body-small}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  button-icon:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.lg}"
    size: "40px"
  tag:
    backgroundColor: "{colors.ink-surface-raised}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.tag}"
    rounded: "{rounded.md}"
    padding: "2px 8px"
  status-pill:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  project-card:
    backgroundColor: "{colors.ink-surface}"
    rounded: "{rounded.xl}"
    padding: "20px"
  browser-frame:
    backgroundColor: "{colors.ink-bg}"
    rounded: "{rounded.lg}"
---

# Design System: Valentín Virzi — Portfolio

## Overview

**Creative North Star: "The Shipping Log"**

The site reads like a well-kept log of shipped work: each entry is dated, labelled and points at something you can open. Proof sits in the foreground (real screenshots in browser frames, live and source links, the CV), and the chrome around it stays as quiet as a terminal. Monospace labels name the sections (`Projects`), date the entries and caption the evidence; Geist sans carries the reading. Nothing decorates for its own sake.

Restraint is the voice. A single emerald signal marks what is live or actionable (the availability dot, the primary action, the "live demo" arrow, the "in production" badge) and appears nowhere else. Depth comes from stepping between near-black surfaces separated by hairline borders, not from shadows or gradients. Motion is limited to color transitions and a single pulsing status dot, and it switches off under `prefers-reduced-motion`.

Dark is the default and light is a full peer, toggled on `<html data-theme>`. Both themes resolve from the same semantic tokens in `src/app/globals.css`, so components never name a raw color. The site rejects skill bars, ratings, testimonial carousels, invented metrics, hero illustrations, glassy gradients and heavy scroll animation.

**Key Characteristics:**
- Near-black tonal layering with hairline borders; light theme mirrors it on zinc paper.
- One accent, emerald, reserved for "live / go / available".
- Geist for reading, Geist Mono for labels, tags, eyebrows and metadata.
- Proof-first cards: a 16:10 browser frame, then problem → solution → stack → links.
- 1040px single-column page with a 180px label gutter on section headers.

## Colors

A zinc-neutral ramp in two themes, plus one emerald signal that changes depth between themes to keep AA contrast.

### Primary
- **Signal Emerald** (#34d399 dark, Signal Emerald Deep #047857 light): the only accent. Use it for the primary button fill, the availability dot, the "in production" badge (on a 10% / 8% tint, `--accent-soft`), solution bullets, the live-demo arrow, the wordmark cursor `_`, and the focus ring (`--ring`). Text on an emerald fill uses **Signal Emerald Ink** (#052e1c) in dark and white in light. The focus ring is translucent in dark (55%) but opaque emerald (#047857) in light, where a tint would fall under 3:1.

### Neutral
- **Ink Background** (#0a0a0b) / **Paper Background** (#fafafa): page canvas (`--bg`), also the inside of browser frames.
- **Ink Surface** (#111113) / **Paper Surface** (#ffffff): cards, secondary and icon buttons, stack panels (`--surface`).
- **Ink Surface Raised** (#17171a) / **Paper Surface Raised** (#f4f4f5): browser-frame toolbars, tags, hover fills (`--surface-2`).
- **Ink Border** (#222226) / **Paper Border** (#e4e4e7): every hairline divider and card edge (`--border`).
- **Ink Border Strong** (#2e2e33) / **Paper Border Strong** (#d4d4d8): hovered cards, secondary buttons, window dots (`--border-strong`).
- **Ink Foreground** (#f4f4f5) / **Paper Foreground** (#09090b): headings and primary text (`--fg`).
- **Ink Muted** (#a1a1aa) / **Paper Muted** (#52525b): body copy, ledes, card descriptions (`--muted`).
- **Ink Subtle** (#86868f) / **Paper Subtle** (#71717a): mono eyebrows, metadata, timestamps, the address bar (`--subtle`). Dark is lifted to #86868f so 11–12px labels clear 4.5:1 on every dark surface.

### Named Rules
**The One Signal Rule.** Emerald means "this is live or this is the next step". If an element is neither, it is not emerald. There is no secondary accent.

**The Token-Only Rule.** Components use the semantic utilities (`bg-surface`, `text-muted`, `border-border` …), never hex values or Tailwind palette colors, so both themes stay in lockstep.

## Typography

**Sans:** Geist (via `next/font`, `--font-geist-sans`), falling back to `ui-sans-serif, system-ui`. Neutral and technical, set tight (`tracking-tight`) at heading sizes.
**Mono:** Geist Mono (`--font-geist-mono`), falling back to `ui-monospace, SFMono-Regular`. The log's handwriting: eyebrows, tags, roles, dates, the wordmark, the address bar.

### Hierarchy
- **Display** (600, 2.25rem mobile → 3.75rem ≥640px, tracking −0.025em, `text-balance`): the hero name. The role sits beneath it one step down (1.875rem → 3rem) in Muted, so the name stays primary and the first project frame reaches the desktop fold.
- **Headline** (600, 1.5rem → 1.875rem; contact title 1.875rem → 2.25rem): section titles.
- **Title** (600, 1.125rem): project names.
- **Body** (400, 1rem–1.125rem, leading 1.625, max ~42rem): hero lede and About paragraphs, in Muted.
- **Body Small** (400, 0.875rem, leading 1.625): card copy, buttons, timeline entries.
- **Label** (Mono 400, 0.75rem, uppercase, tracking 0.025em, Subtle): section eyebrows (`Projects`, unnumbered), `Problem` / `Solution` terms (0.7rem), timeline dates.
- **Tag** (Mono 400, 0.72rem, line-height 1.25rem): stack chips and project role lines.

### Named Rules
**The Mono-Means-Metadata Rule.** Monospace is for labels, data and captions only, never for a sentence a visitor has to read.

## Layout

A single centered column, `container-page`: max-width 1040px, side padding 20px, rising to 32px at ≥640px. Sections stack vertically with 80px vertical padding (112px at ≥640px), except where two paddings would meet: the hero hands off to Projects with a tight 24–32px + 48–56px seam so proof starts early; full-bleed bands (Stack, footer) use a top and bottom border, with Stack sitting on `bg-surface/40`.

Section headers use a two-column grid at ≥768px: a 180px gutter for the mono eyebrow, then the title and intro (`max-w-xl`). About reuses the same 180px gutter for its narrative (`max-w-2xl`) and for the mono labels of its stacked Experience, Education and Languages rows.

Projects form a bento grid: one column on mobile, two at ≥768px, with a 20px gap. The first (featured) project spans both columns and splits internally into `1.15fr / 1fr` (frame | text). An odd last card also spans both columns. Stack is a four-panel grid (one column on mobile, 2×2 at ≥640px) inside a single bordered, rounded container.

Breakpoints are Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px. The header is sticky (56px). Below `md`, the nav moves to a second, horizontally scrollable row. `scroll-padding-top: 5rem` keeps anchored sections clear of it.

## Elevation & Depth

Flat, with tonal layering. Depth comes from the step bg → surface → surface-2, plus a border change on hover (`border` → `border-strong`). Cards never lift or cast a shadow.

**Shadow Vocabulary** (only for things that float above the page):
- `shadow-lg shadow-black/20`: the "email copied" toast.
- `shadow-2xl shadow-black/40`: the phone frame overlapping the featured browser frame.

The sticky header uses `bg-bg/70` with `backdrop-blur-md`. That is the only translucency in the system.

### Named Rules
**The Flat Log Rule.** If it scrolls with the page, it has no shadow. Only overlays (toasts, the overlapping phone) may cast one.

## Shapes

Gently rounded, never pill-heavy. Radii: 4px for small inline links, 6px for tags, nav links and the focus outline, 8px for buttons, the browser frame and icon buttons, 12px for cards and the stack container. Pills (full radius) are reserved for status: the availability pill, the "in production" badge and the status dot. Every container edge is a 1px hairline in `--border`. The phone mockup is the one exception, at ~18px outer and 14px inner radius, echoing a device.

## Components

### Buttons
Compact and quiet. Height 40px, horizontal padding 16px, 8px radius, 0.875rem medium, an 8px icon gap, and 150ms color transitions (recipes in `src/components/ui.tsx`).
- **Primary:** Signal Emerald fill with Emerald Ink text; on hover, opacity drops to 90%. One per view: "View projects" in the hero, "Send an email" in the contact section, which also offers "Download CV" as a secondary button.
- **Secondary:** Surface fill, `border-strong` edge, Foreground text; on hover the border goes to `subtle` and the fill to `surface-2`. Used for the CV download and the copy-email button (in mono).
- **Ghost:** no fill, Muted text; on hover the fill goes to `surface-2` and the text to Foreground. Used for the footer LinkedIn and GitHub links.
- **Icon:** a 40px square with a Surface fill, a `border` edge and Muted icon; on hover the border goes to `border-strong` and the icon to Foreground. Every icon button carries an `aria-label`.
- **Focus (all):** a 2px `--ring` outline offset by 2px, global via `:focus-visible`.
- **Touch:** controls are at least 40px; inline text links (Live demo, Source, More on GitHub, Back to top, the badge, the wordmark) carry the `hit-44` utility, an invisible 44×44 hit area that leaves layout untouched.

### Tags
A mono chip: 0.72rem, a `surface-2` fill with a `border` edge, 6px radius, 2px × 8px padding, Muted text. Tags list tech stacks, always as an `<ul>` of `<li>`.

### Status pill
A full-radius Surface pill with a `border` edge and 0.75rem Muted text, led by an 8px emerald dot that pings (`motion-safe` only). It appears once, at the top of the hero.

### Project card (signature)
An `<article>` with a Surface fill, a `border` edge and a 12px radius, padded 16px (20px at ≥640px). On hover, its border goes to `border-strong`. Inside, in order: a **browser frame**, a mono line with the year and role (`2026 · Client project · Full-stack`; the featured card adds an emerald "in production" status pill, not a link, because production is login-only), the title, a summary, a `<dl>` with **Problem** and **Solution** (solution items get a 4px emerald bullet), stack tags, then links: "Live demo" (Foreground, emerald ↗) and "Source" (Muted, GitHub icon), or a locked "Private repo". An optional mono `liveNote` ("Sample data") follows the live link.

### Browser frame (signature)
An 8px-radius frame with a 32px `surface-2` toolbar: three `border-strong` dots and a centered mono address bar showing the project domain. The screenshot sits in a 16:10 box (`object-cover object-top`). Without a screenshot, a dotted-grid wireframe stands in. On the featured card, an optional phone frame (27% width, aspect 390/844) overlaps the bottom-right, with padding reserved so it never covers the text. Below 640px the browser frame would shrink past legibility, so the card shows only the phone still (centered, half the card width, max 220px) and hides the overlapping phone. The phone can hold a muted screen recording (`mobileVideo`) instead of a still. It plays only while on screen and never under reduced motion, and it carries a 32px pause/play button in the bottom-right corner, drawn as the 8px icon button (Surface fill, `border` edge, Muted icon, no blur) with a `hit-44` touch area. Without JS it shows the poster.

### Navigation
A sticky 56px header. On the left, the mono wordmark `valentin.virzi` with an emerald `_`. On the right: anchor links (Muted → Foreground), a hairline divider, the `EN | ES` switch (the current language is plain Foreground text, the other a link with `hreflang`), the theme toggle (a 40px ghost square) and an outlined 36px "CV" link. The header row is `min-h-14` and its right-hand cluster wraps, so enlarged text never pushes controls off-screen.

### Toast
A bottom-centered `role="status"` live region that is always mounted. When copy succeeds it shows a Surface card with a `border-strong` edge, an emerald check and the message, fading and rising 8px in over 200ms.

## Do's and Don'ts

### Do:
- **Do** reference semantic tokens (`bg-surface`, `text-muted`, `border-border`, `text-accent`), and add a new color as a token in both `:root` and `[data-theme="light"]` first.
- **Do** keep emerald for live, available and next-step signals: one primary button per view.
- **Do** caption with Geist Mono at 0.7–0.75rem in `--subtle`, uppercase with 0.025em tracking for eyebrows and terms.
- **Do** show proof in the browser frame: real 1600×1000 webp screenshots under 200 KB, with the information in the top 60%, using test data only.
- **Do** keep cards flat: hairline `--border`, which goes to `--border-strong` on hover.
- **Do** wrap all motion in `motion-safe:` or rely on the global reduced-motion override.
- **Do** add `hit-44` to any text-sized link or pill, and keep real controls at 40px or more.
- **Do** keep every string in `src/data/portfolio.ts` with EN and ES peers.

### Don't:
- **Don't** add a second accent color, gradients, glows or colored shadows.
- **Don't** add skill bars, percentages, ratings, testimonial blocks or invented metrics (see PRODUCT.md).
- **Don't** put shadows on cards or sections. Shadows belong to overlays only.
- **Don't** set sentences in monospace or headings in mono.
- **Don't** use raw Tailwind palette colors (`text-emerald-400`, `bg-zinc-900`) in components.
- **Don't** add scroll-triggered reveal animations or parallax.
- **Don't** exceed a 12px radius on containers, or use pills for anything other than status.
