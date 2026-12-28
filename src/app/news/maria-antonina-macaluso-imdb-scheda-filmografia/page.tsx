import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso IMDb: scheda e filmografia comple..." },
  description: "La scheda IMDb ufficiale di Maria Antonina Macaluso (nm14708762): filmografia completa, biografia, premi, cast. Tutti i film e le serie TV dell'attrice ...",
  alternates: { canonical: "/news/maria-antonina-macaluso-imdb-scheda-filmografia" },
  openGraph: {
    title: "Maria Antonina Macaluso IMDb: scheda e filmografia comple...",
    description: "La scheda IMDb ufficiale di Maria Antonina Macaluso (nm14708762): filmografia completa, biografia, premi, cast. Tutti i film e le serie TV dell'attrice ...",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

export default function MariaAntoninaMacalusoImdbSchedaFilmografiaPage() {
  return (
    <main id="main">

      <PageHero
        title="Maria Antonina Macaluso su IMDb"
        subtitle="Approfondimento"
      />

      <article className="cinematic-container py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6">
        <Reveal>
          <p className="text-lg text-cream/85">"La scheda IMDb ufficiale di Maria Antonina Macaluso (nm14708762): filmografia completa, biografia, premi, cast. Tutti i film e le serie TV dell'attrice siciliana."</p>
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
