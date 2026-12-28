import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso e Camporeale: le radici siciliane..." },
  description: "Camporeale (PA), il paese siciliano dove è cresciuta Maria Antonina Macaluso. Storia, tradizioni, paesaggio del borgo montano della provincia di Palermo.",
  alternates: { canonical: "/news/maria-antonina-macaluso-camporeale-sicilia" },
  openGraph: {
    title: "Maria Antonina Macaluso e Camporeale: le radici siciliane...",
    description: "Camporeale (PA), il paese siciliano dove è cresciuta Maria Antonina Macaluso. Storia, tradizioni, paesaggio del borgo montano della provincia di Palermo.",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

export default function MariaAntoninaMacalusoCamporealeSiciliaPage() {
  return (
    <main id="main">

      <PageHero
        title="Maria Antonina Macaluso e Camporeale"
        subtitle="Le radici siciliane dell'attrice di Palermo"
      />

      <article className="bg-section-alt py-24 md:py-32">
        <div className="cinematic-container">
          <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Il borgo montano</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Camporeale sorge a 430 metri sul livello del mare, arroccato tra i monti dell'interno siciliano. Il paesaggio è dominato da colline, uliveti, vigneti e boschi. Il tempo scorre al ritmo delle stagioni e della luce — elementi che hanno formato l'identità siciliana di Maria Antonina.</p>
          </div>
        </Reveal>
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Tradizioni e cultura</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Camporeale è famoso per la produzione di vino (in particolare il Nero d'Avola), l'olio extravergine di oliva e i prodotti tipici siciliani. Le tradizioni religiose, le feste patronali e i riti agricoli segnano il calendario del paese.</p>
          </div>
        </Reveal>
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">L'influenza su Maria Antonina</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Crescere a Camporeale ha dato a Maria Antonina Macaluso un'identità profondamente siciliana. Le radici, i volti, i paesaggi del borgo si ritrovano nei film interpretati, soprattutto nelle opere di Angelo Faraci girate nei borghi siciliani.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Archivio digitale autorevole. Dati verificati da fonti pubbliche.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Instagram@mary.macaluso09Facebook@mary.macaluso.16TikTok@mary.macaluso© 2026 Maria Antonina Macaluso. Tutti i diritti riservati.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Legge 22 aprile 1941, n. 633 — Riproduzione vietata</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap gap-4">
            <Link href="/biografia" className="btn-cinema">Biografia di Maria Antonina</Link>
          </div>
        </Reveal>
          </div>
        </div>
      </article>
    </main>
  );
}
