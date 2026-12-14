import { ImageResponse } from "next/og";
import { content, isLocale, locales, site } from "@/data/portfolio";

export const alt = `${site.name} — Full-Stack & Frontend Web Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Link-preview card for LinkedIn / X / Slack, generated at build time. */
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const c = content[isLocale(lang) ? lang : "en"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0a0b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
          backgroundImage: "radial-gradient(#222226 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontFamily: "monospace", color: "#a1a1aa" }}>
          {site.wordmark}
          <span style={{ color: "#34d399" }}>_</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 44, color: "#a1a1aa", marginTop: 20, letterSpacing: -1 }}>{c.hero.role}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 20px",
              border: "1px solid #2e2e33",
              borderRadius: 999,
              background: "#111113",
              color: "#a1a1aa",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#34d399" }} />
            {c.hero.status}
          </div>
          <div style={{ display: "flex", fontFamily: "monospace", color: "#71717a" }}>
            React · Next.js · TypeScript · PostgreSQL
          </div>
        </div>
      </div>
    ),
    size,
  );
}
