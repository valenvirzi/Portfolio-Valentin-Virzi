# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** technical recruiters and engineering managers hiring for remote frontend or full-stack roles, mostly at international, remote-friendly companies. They arrive from a LinkedIn message, a job application or a CV link, often on a phone, and decide within seconds whether to read further. Their job: check whether Valentín can ship real, working web software and is worth an interview.
- **Secondary:** hiring teams in Buenos Aires and the rest of LATAM evaluating the same thing in Spanish. Spanish is a full peer, not a courtesy translation, but English is the default.

## Product Purpose

A personal developer portfolio for Valentín Virzi, a full-stack / frontend web developer based in Buenos Aires looking for a remote frontend or full-stack role. It exists to turn a recruiter's first visit into an interview request. Success means the visitor understands who he is and what he builds in under three seconds, opens at least one live project, and then copies his email, opens LinkedIn or downloads his CV.

## Positioning

A frontend and full-stack developer who combines clean frontend work with 6+ years of real B2B experience in wholesale sales, account management and logistics. His flagship project, a B2B ordering platform for an olive oil distributor, comes straight from that background: he built software for an operational problem he had lived himself. Few developer portfolios can truthfully claim that domain experience.

## Operating Context

- Visitors come from LinkedIn, job boards, emailed applications and shared links. The OpenGraph/Twitter preview is often the first impression.
- Reviews are quick and skimmable, often on mobile. Live demos, source links and the CV are what get checked.
- Two languages are served as static routes: `/en` (default) and `/es`.

## Capabilities and Constraints

- Stack in place: Next.js 16 (App Router, SSG), TypeScript, Tailwind CSS v4, deployed on Vercel (`valentin-virzi.vercel.app`).
- All content (copy, projects, stack, links) lives in `src/data/portfolio.ts` with `en` and `es` copy. It must stay editable from that one file.
- The site must render fully without client JavaScript. Interactivity is limited to copy-email, the theme toggle and the language switch.
- Targets: Lighthouse 95+, full keyboard navigation, mobile-first.
- **Projects shown:**
  - **Aceite de Oliva B2B ordering** (`pedidos.aceiteoliva.com.ar`): live, in **early adoption**, login-only. Public proof is the demo deployment at `taking-buy-orders-app.vercel.app` (same codebase, `DEMO_MODE`, one-click role login, fake data reset nightly) plus the screenshots in `public/projects/` (local seeded copy, test data). Copy must not imply established scale, many users or measured business impact.
  - **DevLife**, an IT career simulator (private repo).
  - **LoadUp**, a plate calculator (public repo).
  - **Hybrid B2B/B2C e-commerce** (`e-commerce-b2b-seafood`, public repo). Its claimed stack (Auth.js, Recharts) still needs checking against the repo.
- Open: the Spanish name of the UNLaM degree ("Tecnicatura en Desarrollo Web" is an assumption).

## Brand Commitments

- Name shown as **Valentín Virzi** (with accent), wordmark `valentin.virzi`.
- Voice: direct, concrete, low on hype. Use first person and plain verbs ("I build", "shipped"), and frame projects as problem → solution.
- No skill percentage bars, ratings, fake testimonials or made-up metrics.
- **No seniority labels** (junior, semi-senior, senior, trainee, "first role") anywhere: not in copy, metadata, OG images or CV links. Let shipped work and the 6+ years of B2B domain experience carry the weight. Owner decision, 2026-12-15.

## Evidence on Hand

- Live deployments and repos for the four projects above (links in `src/data/portfolio.ts`).
- **Available to add:** real 16:10 screenshots of each live project (to go in `public/projects/`), and self-hosted EN and ES CV PDFs (to replace the current Google Drive link).
- Credentials: UNLaM Web Developer degree (2024 – present), Coderhouse full-stack specialization (2023 – 2025), Cambridge FCE (English C1/B2).
- **Do not fabricate:** usage numbers, revenue or performance metrics, client counts, testimonials or quotes, employer names. None are available for publication.

## Product Principles

1. **Proof over claims.** Every assertion should point to something the visitor can open: a live demo, the source, the CV.
2. **Three-second clarity.** Name, role, availability and the next action are clear before any scrolling.
3. **Domain experience is the differentiator.** Lead with problems from real operations, not tutorial exercises.
4. **Honest scope.** Describe early-stage work as early-stage. Credibility with engineering managers is worth more than inflated scope.
5. **Remote-first, bilingual by design.** English first for international hiring, with Spanish as a complete, first-class version.

## Accessibility & Inclusion

WCAG 2.1 AA contrast in both themes, full keyboard operation with visible focus, a skip link, `prefers-reduced-motion` respected, and correct `lang`/`hreflang` per locale.
