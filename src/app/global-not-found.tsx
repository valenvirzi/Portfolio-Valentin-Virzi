import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NotFoundView } from "@/components/NotFoundView";
import { themeColors, themeScript } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = { title: "404" };

// This file bypasses every layout, so it repeats the document shell and the theme setup.
export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content={themeColors.dark} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <NotFoundView />
      </body>
    </html>
  );
}
