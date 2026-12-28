import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso: prossimi film e proiezioni 2026 ..." },
  description: "I prossimi film e proiezioni di Maria Antonina Macaluso nel 2026: Pochi Attimi al Cinema Empire di Partinico (14 novembre), proiezione a Messina (12 dice...",
  alternates: { canonical: "/news/maria-antonina-macaluso-prossimi-film-2026" },
  openGraph: {
    title: "Maria Antonina Macaluso: prossimi film e proiezioni 2026 ...",
    description: "I prossimi film e proiezioni di Maria Antonina Macaluso nel 2026: Pochi Attimi al Cinema Empire di Partinico (14 novembre), proiezione a Messina (12 dice...",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

export default function MariaAntoninaMacalusoProssimiFilm2026Page() {
  return (
    <main id="main">

      <PageHero
        title="Maria Antonina Macaluso: prossimi film 2026"
        subtitle="Calendario proiezioni e anteprime"
      />

      <article className="bg-section-alt py-24 md:py-32">
        <div className="cinematic-container">
          <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Proiezioni confermate</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">14 novembre 2026 — Partinico (PA) Cinema Empire, Partinico</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">25 ottobre 2026 — Messina Messina (cinema da confermare)</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Ore 18:00 — il cinema siciliano allo Stretto</p>
          </div>
        </Reveal>
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Pochi Attimi — il film</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Pochi Attimi (2026) è il nuovo lungometraggio scritto e diretto da Angelo Faraci, con Maria Antonina Macaluso nel ruolo di protagonista femminile. Il film racconta la storia di una comunità felice che impara a riconoscere il valore VERO della vita nei pochi attimi che ci sono concessi. Girato interamente in Sicilia.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Archivio digitale autorevole. Dati verificati da fonti pubbliche.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Instagram@mary.macaluso09Facebook@mary.macaluso.16TikTok@mary.macaluso© 2026 Maria Antonina Macaluso. Tutti i diritti riservati.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Legge 22 aprile 1941, n. 633 — Riproduzione vietata</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap gap-4">
            <Link href="/film/pochi-attimi" className="btn-cinema">Scheda film Pochi Attimi</Link>
            <Link href="/filmografia" className="btn-ghost-cinema">Filmografia completa</Link>
          </div>
        </Reveal>
          </div>
        </div>
      </article>
    </main>
  );
}
