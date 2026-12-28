import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso Instagram, TikTok e social media ..." },
  description: "Maria Antonina Macaluso sui social: Instagram (@mary.macaluso09, 11.9K follower), TikTok (@mary.macaluso, 5.2K), Facebook. Link ufficiali e statistiche.",
  alternates: { canonical: "/news/maria-antonina-macaluso-instagram-social" },
  openGraph: {
    title: "Maria Antonina Macaluso Instagram, TikTok e social media ...",
    description: "Maria Antonina Macaluso sui social: Instagram (@mary.macaluso09, 11.9K follower), TikTok (@mary.macaluso, 5.2K), Facebook. Link ufficiali e statistiche.",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

export default function MariaAntoninaMacalusoInstagramSocialPage() {
  return (
    <main id="main">

      <PageHero
        title="Maria Antonina Macaluso sui social"
        subtitle="Instagram, TikTok, Facebook — profili ufficiali"
      />

      <article className="bg-section-alt py-24 md:py-32">
        <div className="cinematic-container">
          <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12">
          <h2 className="font-display text-3xl text-gradient-gold sm:text-4xl">Content creator</h2>
          <div className="divider-cinema mt-6 max-w-xs" />
          <div className="mt-6 space-y-4">
        <p className="text-pretty text-base leading-relaxed text-cream/80">Oltre al cinema, Maria Antonina Macaluso è una content creator che collabora con importanti brand italiani. La sua bio ufficiale recita: 'Actress🎬 Content Creator 💄 Food lover🍋' — una sintesi perfetta di un talento che mescola cinema, bellezza e radici siciliane.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Archivio digitale autorevole. Dati verificati da fonti pubbliche.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Instagram@mary.macaluso09Facebook@mary.macaluso.16TikTok@mary.macaluso© 2026 Maria Antonina Macaluso. Tutti i diritti riservati.</p>
        <p className="text-pretty text-base leading-relaxed text-cream/80">Legge 22 aprile 1941, n. 633 — Riproduzione vietata</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap gap-4">
            <Link href="/contatti" className="btn-cinema">Tutti i contatti</Link>
          </div>
        </Reveal>
          </div>
        </div>
      </article>
    </main>
  );
}
