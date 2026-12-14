import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Contact, Footer } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Stack } from "@/components/Stack";
import { content, isLocale } from "@/data/portfolio";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {content[lang].a11y.skip}
      </a>
      <div id="top" />
      <Header locale={lang} />
      <main id="main">
        <Hero locale={lang} />
        <Projects locale={lang} />
        <Stack locale={lang} />
        <About locale={lang} />
        <Contact locale={lang} />
      </main>
      <Footer locale={lang} />
    </>
  );
}
