import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso: età, biografia e carriera — M.A.M." },
  description: "Maria Antonina Macaluso: età (24 anni, nata 9 novembre 2001 a Bologna), biografia completa, carriera cinematografica, filmografia e vita privata con Ang...",
  alternates: { canonical: "/news/maria-antonina-macaluso-eta-biografia" },
  openGraph: {
    title: "Maria Antonina Macaluso: età, biografia e carriera — M.A.M.",
    description: "Maria Antonina Macaluso: età (24 anni, nata 9 novembre 2001 a Bologna), biografia completa, carriera cinematografica, filmografia e vita privata con Ang...",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Quanti anni ha Maria Antonina Macaluso?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Maria Antonina Macaluso ha 24 anni: è nata a Bologna il 9 novembre 2001 (segno zodiacale Scorpione)."
      }
    },
    {
      "@type": "Question",
      "name": "Dove è nata Maria Antonina Macaluso?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Maria Antonina Macaluso è nata a Bologna il 9 novembre 2001, ma è cresciuta a Camporeale, in provincia di Palermo (Sicilia)."
      }
    },
    {
      "@type": "Question",
      "name": "Qual è la biografia di Maria Antonina Macaluso?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Maria Antonina Macaluso è un'attrice siciliana, nata a Bologna nel 2001 e cresciuta a Camporeale (PA). Ha debuttato nel cinema nel 2019 con la fiction Sky 'Ciò che non ti ho detto' diretta da Angelo Faraci. Ha interpretato otto produzioni cinematografiche tra cui Provvidenza, Separati Mai, Il Mistero di Spartivento e Pochi Attimi (2026)."
      }
    }
  ]
};

export default function MariaAntoninaMacalusoEtaBiografiaPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        title="Maria Antonina Macaluso: età, biografia e carriera"
        subtitle="Tutto sull'attrice siciliana di Camporeale"
      />

      <article className="bg-section-alt py-24 md:py-32">
        <div className="cinematic-container">
          <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Biografia essenziale</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Maria Antonina Macaluso nasce a Bologna ma cresce in Sicilia, a Camporeale, paesino arroccato tra i monti della provincia di Palermo. Bologna è stato il suo primo respiro; la Sicilia è tutto il resto. Le radici non si misurano con il luogo di nascita ma con dove si è vissuto e appartenuto.</p>
          </div>
        </Reveal>
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Carriera cinematografica</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Il debutto cinematografico avviene nel 2019 con la fiction Sky 'Ciò che non ti ho detto', scritta e diretta da Angelo Faraci. Da quel momento, Maria Antonina interpreta otto produzioni cinematografiche e televisive, sette delle quali dirette da Angelo Faraci.</p>
          </div>
        </Reveal>
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Vita privata</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Dal 14 agosto 2019 Maria Antonina Macaluso è fidanzata con il regista Angelo Faraci. Il loro sodalizio artistico e di vita ha generato otto produzioni cinematografiche, facendoli diventare una delle coppie più note del cinema siciliano contemporaneo.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Archivio digitale autorevole. Dati verificati da fonti pubbliche.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Instagram@mary.macaluso09Facebook@mary.macaluso.16TikTok@mary.macaluso© 2026 Maria Antonina Macaluso. Tutti i diritti riservati.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Legge 22 aprile 1941, n. 633 — Riproduzione vietata</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap gap-4">
            <Link href="/biografia" className="btn-cinema">Biografia completa</Link>
            <Link href="/filmografia" className="btn-ghost-cinema">Filmografia</Link>
          </div>
        </Reveal>
          </div>
        </div>
      </article>
    </main>
  );
}
