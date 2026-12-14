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
- `stack` — the three skill columns
- `content.en` / `content.es` — all UI copy

## Structure

```
src/
  app/
    globals.css               design tokens (dark default + light)
    [lang]/layout.tsx         <html>, fonts, metadata, OG/Twitter, JSON-LD
    [lang]/page.tsx           page composition
    [lang]/opengraph-image.tsx  generated 1200×630 link preview per language
    sitemap.ts, robots.ts, icon.svg
  components/                 Header, Hero, Projects, BrowserFrame, Stack, About, Contact,
                              CopyEmailButton + ThemeToggle (the only client components)
  data/portfolio.ts           single source of truth
```
