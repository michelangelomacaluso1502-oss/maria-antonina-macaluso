import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso: fiction TV e serie televisive — ..." },
  description: "Le fiction TV e serie televisive interpretate da Maria Antonina Macaluso: Cio che non ti ho detto (Sky 2019), Vanina (Canale 5 2024), Di Tutto un po (20...",
  alternates: { canonical: "/news/maria-antonina-macaluso-fiction-tv-serie" },
  openGraph: {
    title: "Maria Antonina Macaluso: fiction TV e serie televisive — ...",
    description: "Le fiction TV e serie televisive interpretate da Maria Antonina Macaluso: Cio che non ti ho detto (Sky 2019), Vanina (Canale 5 2024), Di Tutto un po (20...",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

export default function MariaAntoninaMacalusoFictionTvSeriePage() {
  return (
    <main id="main">

      <PageHero
        title="Maria Antonina Macaluso nelle fiction TV"
        subtitle="Approfondimento"
      />

      <article className="cinematic-container py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6">
        <Reveal>
          <p className="text-lg text-cream/85">"Le fiction TV e serie televisive interpretate da Maria Antonina Macaluso: Cio che non ti ho detto (Sky 2019), Vanina (Canale 5 2024), Di Tutto un po (2025). Cast, ruoli, episodi."</p>
        </Reveal>
        <Reveal>
          <p className="text-cream/75 leading-relaxed">Approfondimento completo su Maria Antonina Macaluso, attrice siciliana nata a Bologna il 9 novembre 2001 e cresciuta a Camporeale (PA). Per ulteriori informazioni consulta la biografia completa e la filmografia ufficiale.</p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/biografia" className="btn-cinema">Biografia completa</Link>
            <Link href="/filmografia" className="btn-ghost-cinema">Filmografia</Link>
            <Link href="/enciclopedia-maria-antonina" className="btn-ghost-cinema">Enciclopedia</Link>
          </div>
        </Reveal>
        </div>
      </article>
    </main>
  );
}
