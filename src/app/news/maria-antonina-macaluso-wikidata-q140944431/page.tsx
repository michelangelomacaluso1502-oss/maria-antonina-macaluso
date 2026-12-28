import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso Wikidata: Q140944431 — M.A.M." },
  description: "La voce Wikidata di Maria Antonina Macaluso (Q140944431): dati strutturati, identificativi, fonti. Wikidata e la base di conoscenza usata da Google Know...",
  alternates: { canonical: "/news/maria-antonina-macaluso-wikidata-q140944431" },
  openGraph: {
    title: "Maria Antonina Macaluso Wikidata: Q140944431 — M.A.M.",
    description: "La voce Wikidata di Maria Antonina Macaluso (Q140944431): dati strutturati, identificativi, fonti. Wikidata e la base di conoscenza usata da Google Know...",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

export default function MariaAntoninaMacalusoWikidataQ140944431Page() {
  return (
    <main id="main">

      <PageHero
        title="Maria Antonina Macaluso su Wikidata (Q140944431)"
        subtitle="Approfondimento"
      />

      <article className="cinematic-container py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6">
        <Reveal>
          <p className="text-lg text-cream/85">"La voce Wikidata di Maria Antonina Macaluso (Q140944431): dati strutturati, identificativi, fonti. Wikidata e la base di conoscenza usata da Google Knowledge Panel."</p>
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
