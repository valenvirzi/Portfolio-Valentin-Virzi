# Valentín Virzi — Portfolio

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4. Fully static (SSG), bilingual (`/en`, `/es`).

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /en
npm run build    # static build; checks types
npm run lint
```

## Editing content

Everything lives in **`src/data/portfolio.ts`**:

- `site` — name, email, GitHub, LinkedIn, CV links (per language)
- `projects` — case-study cards. The first one is the full-width featured card.
  Add a 16:10 screenshot to `public/projects/` and set `image: "/projects/name.webp"`.
  Leave `sourceUrl` empty for private repos.
  Optional: `mobileImage` (phone still) or `mobileVideo` (`{ src, poster }`, a muted ~30s MP4 shown in
  the phone frame of the wide card). Record only from demo or test data, never production.
- `stack` — the three skill columns
- `content.en` / `content.es` — all UI copy

## CVs

The EN and ES CVs live in `scripts/cv/cv-data.mjs` and are rendered to one-page, ATS-friendly PDFs:

```bash
npm run cv                        # public/cv/valentin-virzi-{en,es}.pdf (served by the site, no phone)
CV_PHONE="+54 ..." npm run cv     # also cv-private/ copies with the phone (git-ignored)
```

It drives a locally installed Edge through `playwright-core` (`CV_BROWSER_CHANNEL=chrome` for Chrome).
Check that each PDF is still one page after editing.

## Structure

```
src/
  app/
    globals.css               design tokens (dark default + light)
    [lang]/layout.tsx         <html>, fonts, metadata, OG/Twitter, JSON-LD
    [lang]/page.tsx           page composition
    [lang]/opengraph-image.tsx  generated 1200×630 link preview per language
    sitemap.ts, robots.ts, icon.svg
DESIGN.md                     design system ("The Shipping Log"); .impeccable/design.json is its sidecar
  components/                 Header, Hero, Projects, BrowserFrame, Stack, About, Contact,
                              CopyEmailButton, ThemeToggle, LanguageLink, PhoneVideo (the only client components)
  data/portfolio.ts           single source of truth
```
