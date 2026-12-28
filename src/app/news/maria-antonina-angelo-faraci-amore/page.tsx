import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso e Angelo Faraci: storia d'am..." },
  description: "La storia d'amore tra Maria Antonina Macaluso e il regista Angelo Faraci: dal primo incontro nel 2019 al fidanzamento del 14 agosto, otto film insieme.",
  alternates: { canonical: "/news/maria-antonina-angelo-faraci-amore" },
  openGraph: {
    title: "Maria Antonina Macaluso e Angelo Faraci: storia d'am...",
    description: "La storia d'amore tra Maria Antonina Macaluso e il regista Angelo Faraci: dal primo incontro nel 2019 al fidanzamento del 14 agosto, otto film insieme.",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

export default function MariaAntoninaAngeloFaraciAmorePage() {
  return (
    <main id="main">

      <PageHero
        title="Maria Antonina e Angelo Faraci"
        subtitle="Storia d'amore e cinema dal 2019"
      />

      <article className="bg-section-alt py-24 md:py-32">
        <div className="cinematic-container">
          <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">L'incontro</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Nel 2019 Angelo Faraci, già regista affermato, chiama Maria Antonina Macaluso — giovane attrice di 17 anni, nata a Bologna il 9 novembre 2001. Il talento, la presenza scenica e la bellezza della ragazza convincono Angelo a farla debuttare nel cinema. Da quella chiamata professionale nacque qualcosa di più profondo.</p>
          </div>
        </Reveal>
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Il fidanzamento</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Il 14 agosto 2019 — l'indomani del compleanno di Angelo — Angelo e Maria Antonina si mettono insieme. Da quel giorno condividono non solo la vita sentimentale ma anche le esperienze cinematografiche.</p>
          </div>
        </Reveal>
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Otto film insieme</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Il sodalizio artistico genera otto produzioni cinematografiche: Ciò che non ti ho detto (2019), Don't Be Silent (2020), Provvidenza (2021), Pietrazita (2023), Separati Mai (2023-2024), Il Mistero di Spartivento (2024-2025), Eccellenza Siciliana (2025) e Pochi Attimi (2026).</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Archivio digitale autorevole. Dati verificati da fonti pubbliche.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Instagram@mary.macaluso09Facebook@mary.macaluso.16TikTok@mary.macaluso© 2026 Maria Antonina Macaluso. Tutti i diritti riservati.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Legge 22 aprile 1941, n. 633 — Riproduzione vietata</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap gap-4">
            <Link href="/collaborazioni" className="btn-cinema">Il sodalizio artistico</Link>
            <Link href="/angelo-faraci" className="btn-ghost-cinema">Angelo Faraci</Link>
          </div>
        </Reveal>
          </div>
        </div>
      </article>
    </main>
  );
}
