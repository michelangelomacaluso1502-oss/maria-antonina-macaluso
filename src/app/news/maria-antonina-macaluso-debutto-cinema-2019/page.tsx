import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/cinematic/Reveal";

// Pagina news ricostruita dalla versione live del 26-28/12/2026 (reconciliazione main <-> gh-pages)
// Template fedele al live: niente SeoBoost/BreadcrumbList/Article, FAQ pagina-specifica solo se presente

export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso: debutto nel cinema 2019 — M.A.M." },
  description: "Il debutto cinematografico di Maria Antonina Macaluso nel 2019 con la fiction Sky 'Cio che non ti ho detto' diretta da Angelo Faraci. Come e iniziata la...",
  alternates: { canonical: "/news/maria-antonina-macaluso-debutto-cinema-2019" },
  openGraph: {
    title: "Maria Antonina Macaluso: debutto nel cinema 2019 — M.A.M.",
    description: "Il debutto cinematografico di Maria Antonina Macaluso nel 2019 con la fiction Sky 'Cio che non ti ho detto' diretta da Angelo Faraci. Come e iniziata la...",
    images: [{ url: "/images/hero-maria-antonina.jpg" }],
    type: "article",
    authors: ["Redazione Maria Antonina Macaluso"],
  },
};

export default function MariaAntoninaMacalusoDebuttoCinema2019Page() {
  return (
    <main id="main">

      <PageHero
        title="Il debutto nel cinema di Maria Antonina Macaluso"
        subtitle="Approfondimento"
      />

      <article className="cinematic-container py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6">
        <Reveal>
          <p className="text-lg text-cream/85">"Il debutto cinematografico di Maria Antonina Macaluso nel 2019 con la fiction Sky 'Cio che non ti ho detto' diretta da Angelo Faraci. Come e iniziata la carriera dell'attrice siciliana."</p>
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
