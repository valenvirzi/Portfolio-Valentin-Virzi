// Renders the CVs (content in cv-data.mjs) to text-based, single-column PDFs that ATS parsers read
// cleanly, using a locally installed Edge or Chrome through playwright-core.
//
//   npm run cv                          public/cv/valentin-virzi-{en,es}.pdf  (no phone, served by the site)
//   CV_PHONE="+54 ..." npm run cv       also cv-private/Valentin-Virzi-CV-{EN,ES}.pdf (git-ignored)
//
// The phone number only ever comes from CV_PHONE, so the public repo never contains it.
// CV_BROWSER_CHANNEL picks the browser: "msedge" (default) or "chrome".
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cv, shared } from "./cv-data.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const a = (l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`;

function html(d, phone) {
  const contact = [esc(shared.email), phone && esc(phone), ...shared.links.map(a)].filter(Boolean).join(" · ");
  const exp = d.experience
    .map(
      (e) => `<div class="entry">
  <div class="row"><strong>${esc(e.role)}</strong><span class="dates">${esc(e.dates)}</span></div>
  <div class="org">${esc(e.org)}${e.link ? ` · ${a(e.link)}` : ""}</div>
  <ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
</div>`,
    )
    .join("");
  const projects = d.projects
    .map((p) => `<div class="entry"><div><strong>${esc(p.name)}</strong> · ${a(p.link)}</div><p>${esc(p.text)}</p></div>`)
    .join("");
  const edu = d.education
    .map(
      (e) => `<div class="entry">
  <div class="row"><span><strong>${esc(e.what)}</strong> · ${esc(e.where)}</span><span class="dates">${esc(e.dates)}</span></div>
  ${e.detail ? `<div class="org">${esc(e.detail)}</div>` : ""}
</div>`,
    )
    .join("");
  const langs = d.languages
    .map((l) => `${esc(l.text)}${l.cert ? `<a href="${esc(shared.fceCertificate)}">${esc(l.cert)}</a>${esc(l.after ?? "")}` : ""}`)
    .join(" · ");

  return `<!DOCTYPE html><html lang="${d.lang}"><head><meta charset="utf-8"><title>${esc(shared.name)} — ${esc(d.title)}</title>
<style>
  @page { size: Letter; margin: 0.42in 0.55in; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 9.3pt; line-height: 1.32; color: #18181b; }
  a { color: #047857; text-decoration: none; }
  h1 { margin: 0; font-size: 21pt; line-height: 1.1; color: #047857; letter-spacing: -0.01em; }
  .title { margin: 2pt 0 0; font-size: 12pt; font-weight: bold; color: #047857; }
  .meta { margin: 3pt 0 0; color: #3f3f46; }
  h2 { margin: 9pt 0 3pt; padding-bottom: 2pt; font-size: 11.5pt; color: #047857; border-bottom: 0.75pt solid #d4d4d8; }
  p { margin: 0; }
  .entry { margin-top: 4pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12pt; }
  .dates { white-space: nowrap; color: #3f3f46; }
  .org { color: #3f3f46; }
  ul { margin: 2pt 0 0; padding-left: 13pt; }
  li { margin: 1pt 0; }
  .skills p { margin: 1.5pt 0; }
  .langs { list-style: none; padding: 0; margin: 0; }
  .nw { white-space: nowrap; }
</style></head><body>
<header>
  <h1>${esc(shared.name)}</h1>
  <p class="title">${esc(d.title)}</p>
  <p class="meta">${esc(d.location)} · ${contact}</p>
</header>
<h2>${esc(d.headings.summary)}</h2>
<p>${esc(d.summary)}</p>
<h2>${esc(d.headings.skills)}</h2>
<div class="skills">${d.skills.map(([k, v]) => `<p><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join("")}<p><strong>${esc(d.headings.languages)}:</strong> ${langs}</p></div>
<h2>${esc(d.headings.experience)}</h2>${exp}
<h2>${esc(d.headings.projects)}</h2>${projects}
<h2>${esc(d.headings.education)}</h2>${edu}
</body></html>`;
}

// Keep hyphenated terms ("Full-Stack", "mobile-first") on one line: a line break at the hyphen
// makes some ATS parsers read two words. Only text nodes inside <body> are touched.
function noHyphenBreaks(doc) {
  const [head, body] = doc.split("<body>");
  const fixed = body.replace(/>([^<]+)</g, (_, text) =>
    `>${text.replace(/[\p{L}\p{N}.]+(?:-[\p{L}\p{N}.]+)+/gu, (w) => `<span class="nw">${w}</span>`)}<`,
  );
  return `${head}<body>${fixed}`;
}

const outDirs = { public: join(root, "public", "cv"), private: join(root, "cv-private") };
const phone = process.env.CV_PHONE?.trim();
const browser = await chromium.launch({ channel: process.env.CV_BROWSER_CHANNEL ?? "msedge" });
const page = await browser.newPage();
for (const variant of phone ? ["public", "private"] : ["public"]) {
  mkdirSync(outDirs[variant], { recursive: true });
  for (const d of Object.values(cv)) {
    await page.setContent(noHyphenBreaks(html(d, variant === "private" ? phone : null)), { waitUntil: "load" });
    const file =
      variant === "public" ? `valentin-virzi-${d.lang}.pdf` : `Valentin-Virzi-CV-${d.lang.toUpperCase()}.pdf`;
    await page.pdf({ path: join(outDirs[variant], file), format: "Letter", printBackground: true, preferCSSPageSize: true });
    console.log(join(variant === "public" ? "public/cv" : "cv-private", file));
  }
}
await browser.close();
