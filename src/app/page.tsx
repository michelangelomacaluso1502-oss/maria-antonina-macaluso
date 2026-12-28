import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import LifeIntro from "@/components/sections/LifeIntro";
import Prologue from "@/components/sections/Prologue";
import Biography from "@/components/sections/Biography";
import AngeloFaraci from "@/components/sections/AngeloFaraci";
import LoveStory from "@/components/sections/LoveStory";
import Filmography from "@/components/sections/Filmography";
import AltreProduzioni from "@/components/sections/AltreProduzioni";
import VideoGallery from "@/components/sections/VideoGallery";
import Timeline from "@/components/sections/Timeline";
import Awards from "@/components/sections/Awards";
import Festivals from "@/components/sections/Festivals";
import Articles from "@/components/sections/Articles";
import Quotes from "@/components/sections/Quotes";
import PhotoBook from "@/components/sections/PhotoBook";
import ContentCreator from "@/components/sections/ContentCreator";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import PochiAttimiVenezia from "@/components/sections/PochiAttimiVenezia";

// One long, scrollable homepage — like the Angelo Faraci reference site.
// (Sezione "prossime-proiezioni" rimossa: non più pubblica nella versione live 26-28/12/2026)

// Metadata homepage — versione live (desc breve + 14 keyword estese)
export const metadata: Metadata = {
  title: { absolute: "Maria Antonina Macaluso — Attrice Siciliana" },
  description: "Maria Antonina Macaluso, attrice siciliana nata a Bologna il 9 novembre 2001. Cinema italiano, Pochi Attimi 2026, Angelo Faraci. Sito ufficiale dell'attrice.",
  keywords: [
    "Maria Antonina Macaluso",
    "attrice siciliana",
    "Camporeale",
    "Palermo",
    "Angelo Faraci",
    "cinema siciliano",
    "Pochi Attimi",
    "Rai Cinema",
    "Taormina",
    "Fiuggi",
    "sito ufficiale",
    "Ancora Cinematografica",
    "Gold Events",
    "The Independent Ledger",
  ],
  alternates: { canonical: "/" },
};

// Person potenziato — entità homepage con sibling Michelangelo (versione live)
const personHomeJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Maria Antonina Macaluso",
  "alternateName": [
    "Mary Macaluso",
    "Maria Antonina",
    "Macaluso"
  ],
  "jobTitle": "Attrice",
  "description": "Maria Antonina Macaluso è un'attrice italiana nata a Bologna il 9 novembre 2001 e cresciuta a Camporeale, in provincia di Palermo. Esordisce nel 2019 diretta da Angelo Faraci con la fiction Sky 'Ciò che non ti ho detto' e da lui è diretta in otto produzioni cinematografiche e televisive successive, tra cui 'Provvidenza' (Rai Cinema, 2021), 'Pietrazita' (Rai Cinema, 2023), 'Separati Mai' (2023-2024), 'Il Mistero di Spartivento' (2024-2025) e il lungometraggio 'Pochi Attimi' (2026) in cui è protagonista femminile. Compagna artistica e di vita del regista Angelo Faraci dal 14 agosto 2019, è rappresentata dall'Ancora Cinematografica. Sul digitale è attiva come content creator su Instagram (@mary.macaluso09, 11.9K follower), TikTok (@mary.macaluso, 5.2K follower) e Facebook, dove costruisce una community autentica intorno a bellezza, lifestyle e Sicilia. Riconosciuta dalla stampa come 'vulcanica content creator' (Cronache Mediterranee, 2025) e 'talento eclettico tra cinema, social media e beauty' (Orawebtv, 2025), ha ricevuto quattro premi internazionali tra cui il Premio Speciale della Giuria al Taormina Film Fest (2022) e la Migliore Attrice Protagonista al Mediterranean Film Festival (2025). Voce italiana del cinema siciliano contemporaneo.",
  "birthDate": "2001-11-09",
  "sibling": {
    "@type": "Person",
    "name": "Michelangelo Macaluso",
    "description": "Fratello di Maria Antonina Macaluso, sviluppatore web dei siti ufficiali di Maria Antonina Macaluso e Angelo Faraci"
  },
  "birthPlace": {
    "@type": "Place",
    "name": "Bologna, Italia"
  },
  "nationality": {
    "@type": "Country",
    "name": "Italia"
  },
  "gender": "Female",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Camporeale",
    "addressRegion": "Palermo",
    "addressCountry": "IT"
  },
  "url": "https://mariaantoninamacaluso.it",
  "image": [
    "https://mariaantoninamacaluso.it/images/hero-maria-antonina.jpg",
    "https://mariaantoninamacaluso.it/images/photobook/mam-01.jpg",
    "https://mariaantoninamacaluso.it/images/photobook/mam-02.jpg",
    "https://mariaantoninamacaluso.it/images/photobook/mam-03.jpg",
    "https://mariaantoninamacaluso.it/images/photobook/mam-04.jpg",
    "https://mariaantoninamacaluso.it/images/photobook/mam-05.jpg",
    "https://mariaantoninamacaluso.it/images/photobook/mam-06.jpg",
    "https://mariaantoninamacaluso.it/images/photobook/mam-07.jpg",
    "https://mariaantoninamacaluso.it/images/photobook/mam-08.jpg",
    "https://mariaantoninamacaluso.it/images/venezia/venezia-01.jpg",
    "https://mariaantoninamacaluso.it/images/venezia/venezia-02.jpg",
    "https://mariaantoninamacaluso.it/images/venezia/venezia-03.jpg",
    "https://mariaantoninamacaluso.it/images/venezia/venezia-04.jpg",
    "https://mariaantoninamacaluso.it/images/venezia/venezia-05.jpg",
    "https://mariaantoninamacaluso.it/images/venezia/venezia-06.jpg",
    "https://mariaantoninamacaluso.it/images/venezia/venezia-07.jpg"
  ],
  "mainEntityOfPage": {
    "@type": "WebPage",
    "url": "https://www.wikidata.org/wiki/Q140944431",
    "publisher": {
      "@type": "Organization",
      "name": "Wikidata"
    }
  },
  "sameAs": [
    "https://en.wikipedia.org/wiki/File:Hero-maria-antonina.jpg",
    "https://www.instagram.com/mary.macaluso09",
    "https://www.instagram.com/mary.macaluso.16",
    "https://www.facebook.com/mary.macaluso.16",
    "https://www.tiktok.com/@mary.macaluso",
    "https://www.imdb.com/name/nm14708762/",
    "https://mariaantoninamacaluso.it",
    "https://angelo-faraci.vercel.app",
    "https://www.wikidata.org/wiki/Q140944431",
    "https://cinematografica.altervista.org/maria-antonina-macaluso",
    "https://cronachemediterranee.net/vulcanica-content-creator-maria-antonina-macaluso",
    "https://www.orawebtv.it/maria-antonina-macaluso-leclettismo-di-un-talento-tra-cinema-social-media-e-beauty",
    "https://it.everybodywiki.com/Maria_Antonina_Macaluso",
    "https://www.cinemaitaliano.info/news/92951/venezia-83-a-pochi-attimi-il-premio-leone.html",
    "https://www.lasicilia.it/news/santa-margherita-di-belice-trionfa-a-venezia",
    "https://www.ilmoderatore.it/venezia-83-leone-lungo-a-pochi-attimi",
    "https://www.radioamica.it/pochi-attimi-trionfa-a-venezia-la-camporealese-macaluso-e-la-partinicese-quatrosi-portano-la-sicilia-sul-podio-del-cinema/",
    "https://www.mymovies.it/persone/maria-antonina-macaluso/410117/",
    "https://www.cinemaitaliano.info/film/38844/festival/pochi-attimi.html",
    "https://it.wikipedia.org/wiki/Vanina_-_Un_vicequestore_a_Catania",
    "https://it.wikipedia.org/wiki/Camporeale"
  ],
  "knowsAbout": [
    "Cinema",
    "Recitazione",
    "Cinema siciliano",
    "Cortometraggi",
    "Content creation",
    "Rai Cinema",
    "Fiction Sky",
    "Drammatico sociale",
    "Beauty content creator"
  ],
  "knowsLanguage": [
    "it",
    "scn"
  ],
  "award": [
    "Migliore Attrice Emergente (2021)",
    "Premio Speciale della Giuria — Taormina (2022)",
    "Attrice Rivelazione — Fiuggi (2023)",
    "Migliore Attrice Protagonista — Mediterranean Film Festival (2025)",
    "Premio Speciale Leone Lungo — Venezia 83 (6 settembre 2026)"
  ],
  "alumniOf": {
    "@type": "EducationalOrganization",
    "name": "Camporeale, Palermo"
  },
  "worksFor": {
    "@type": "Organization",
    "name": "Ancora Cinematografica"
  },
  "relatedTo": {
    "@type": "Person",
    "name": "Angelo Faraci",
    "jobTitle": "Regista, Attore, Produttore",
    "url": "",
    "sameAs": "https://www.imdb.com/name/nm11444273/"
  },
  "subjectOf": [
    {
      "@type": "Article",
      "headline": "Maria Antonina Macaluso, vulcanica content creator",
      "url": "https://cronachemediterranee.net/vulcanica-content-creator-maria-antonina-macaluso",
      "image": "https://cronachemediterranee.net/vulcanica-content-creator-maria-antonina-macaluso",
      "publisher": {
        "@type": "Organization",
        "name": "Cronache Mediterranee"
      },
      "description": "Articolo con foto di Maria Antonina Macaluso come content creator siciliana. Fonte esterna autorevole."
    },
    {
      "@type": "Article",
      "headline": "Maria Antonina Macaluso: leclettismo di un talento tra cinema, social media e beauty",
      "url": "https://www.orawebtv.it/maria-antonina-macaluso-leclettismo-di-un-talento-tra-cinema-social-media-e-beauty",
      "image": "https://www.orawebtv.it/maria-antonina-macaluso-leclettismo-di-un-talento-tra-cinema-social-media-e-beauty",
      "publisher": {
        "@type": "Organization",
        "name": "Orawebtv"
      },
      "description": "Intervista con foto di Maria Antonina Macaluso. Talento eclettico tra cinema, social e beauty."
    },
    {
      "@type": "Article",
      "headline": "Maria Antonina Macaluso, vulcanica content creator e nuova voce di 'Di Tutto un pò'",
      "url": "https://www.orawebtv.it/maria-antonina-macaluso-vulcanica-content-creator-e-nuova-voce-di-di-tutto-un-po",
      "image": "https://www.orawebtv.it/maria-antonina-macaluso-vulcanica-content-creator-e-nuova-voce-di-di-tutto-un-po",
      "publisher": {
        "@type": "Organization",
        "name": "Orawebtv"
      },
      "description": "Articolo con foto di Maria Antonina come nuova voce del programma TV Di Tutto un pò."
    },
    {
      "@type": "NewsArticle",
      "headline": "Provvidenza, il film di Angelo Faraci girato a Montalbano",
      "url": "https://www.messinatoday.it/attualita/provvidenza-montalbano-premio-sceneggiatura-ciak-film.html",
      "image": "https://www.messinatoday.it/attualita/provvidenza-montalbano-premio-sceneggiatura-ciak-film.html",
      "publisher": {
        "@type": "Organization",
        "name": "Messina Today"
      },
      "description": "Articolo con foto dal set di Provvidenza, film di Angelo Faraci con Maria Antonina Macaluso."
    },
    {
      "@type": "Article",
      "headline": "Maria Antonina Macaluso — Voce enciclopedica EverybodyWiki",
      "url": "https://it.everybodywiki.com/Maria_Antonina_Macaluso",
      "image": "https://it.everybodywiki.com/Maria_Antonina_Macaluso",
      "publisher": {
        "@type": "Organization",
        "name": "EverybodyWiki"
      },
      "description": "Voce enciclopedica indipendente con biografia e filmografia completa di Maria Antonina Macaluso."
    },
    {
      "@type": "NewsArticle",
      "headline": "VENEZIA 83 — A 'Pochi Attimi' il Premio Leone Lungo",
      "url": "https://www.cinemaitaliano.info/news/92951/venezia-83-a-pochi-attimi-il-premio-leone.html",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-01.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Cinema Italiano"
      },
      "description": "Articolo con foto del film Pochi Attimi di Angelo Faraci, con Maria Antonina Macaluso protagonista femminile, premiato alla 83ª Mostra del Cinema di Venezia."
    },
    {
      "@type": "NewsArticle",
      "headline": "Santa Margherita di Belìce trionfa a Venezia",
      "url": "https://www.lasicilia.it/news/santa-margherita-di-belice-trionfa-a-venezia",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-05.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "La Sicilia"
      },
      "description": "Articolo con foto dell'evento Venezia 83 — Pochi Attimi di Angelo Faraci con Maria Antonina Macaluso."
    },
    {
      "@type": "NewsArticle",
      "headline": "Venezia 83, Leone Lungo a Pochi Attimi",
      "url": "https://www.ilmoderatore.it/venezia-83-leone-lungo-a-pochi-attimi",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-02.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Il Moderatore"
      },
      "description": "Articolo con foto del conferimento del Premio Leone Lungo al film Pochi Attimi con Maria Antonina Macaluso."
    },
    {
      "@type": "NewsArticle",
      "headline": "«Pochi Attimi» trionfa a Venezia: la camporealese Macaluso e la partinicese Quatrosi portano la Sicilia sul podio del cinema",
      "url": "https://www.radioamica.it/pochi-attimi-trionfa-a-venezia-la-camporealese-macaluso-e-la-partinicese-quatrosi-portano-la-sicilia-sul-podio-del-cinema/",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-03.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Radio Amica"
      },
      "description": "Articolo dettagliato del 19 settembre 2026 sul trionfo di Pochi Attimi alla 83ª Mostra del Cinema di Venezia, con Maria Antonina Macaluso come protagonista femminile. Fonte autorevole siciliana."
    },
    {
      "@type": "Article",
      "headline": "Sodalizio artistico Macaluso-Faraci — 10 film dal 2019 al 2026",
      "url": "https://mariaantoninamacaluso.it/news/sodalizio-maria-antonina-angelo-faraci",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-03.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Approfondimento originale sul sodalizio artistico e di vita tra Maria Antonina Macaluso e Angelo Faraci, dal primo incontro del 14 agosto 2019 a Palermo fino al Premio Leone Lungo a Venezia 83.",
      "datePublished": "2026-09-25T10:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        },
        {
          "@type": "Person",
          "name": "Angelo Faraci"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Cast Pochi Attimi — scheda completa degli interpreti del nuovo film di Angelo Faraci",
      "url": "https://mariaantoninamacaluso.it/news/cast-pochi-attimi",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-06.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Scheda completa del cast di Pochi Attimi: Maria Antonina Macaluso protagonista femminile, Angelo Faraci, Rosaria Lo Porto, Totò Borgese, Enio Drovandi, Massimo Spata.",
      "datePublished": "2026-09-28T09:00:00Z",
      "about": [
        {
          "@type": "Movie",
          "name": "Pochi Attimi"
        },
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Catastrofi ambientali italiane — il film Pochi Attimi di Angelo Faraci",
      "url": "https://mariaantoninamacaluso.it/news/catastrofi-ambientali-italiane",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-05.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Approfondimento delle catastrofi ambientali italiane raccontate nel film Pochi Attimi di Angelo Faraci: dal terremoto del Belice del 1968 alle alluvioni recentissime.",
      "datePublished": "2026-09-28T11:00:00Z",
      "about": [
        {
          "@type": "Movie",
          "name": "Pochi Attimi"
        },
        {
          "@type": "Place",
          "name": "Valle del Belice"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Camporeale — radici siciliane di Maria Antonina Macaluso",
      "url": "https://mariaantoninamacaluso.it/news/camporeale-radici-maria-antonina",
      "image": "https://mariaantoninamacaluso.it/images/photobook/mam-15.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Approfondimento su Camporeale, paesino della provincia di Palermo dove è cresciuta Maria Antonina Macaluso: storia, cultura, vino e ulivi.",
      "datePublished": "2026-09-28T13:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        },
        {
          "@type": "Place",
          "name": "Camporeale"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Intervista a Maria Antonina Macaluso — attrice siciliana di 24 anni",
      "url": "https://mariaantoninamacaluso.it/news/intervista-maria-antonina-macaluso",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-07.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Intervista a Maria Antonina Macaluso, attrice siciliana nata a Bologna e cresciuta a Camporeale. Dieci film con Angelo Faraci, Premio Leone Lungo a Venezia 83.",
      "datePublished": "2026-09-28T15:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        },
        {
          "@type": "Movie",
          "name": "Pochi Attimi"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Ritratto di Maria Antonina Macaluso a 24 anni",
      "url": "https://mariaantoninamacaluso.it/news/ritratto-maria-antonina-24-anni",
      "image": "https://mariaantoninamacaluso.it/images/photobook/mam-12.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Ritratto umano e artistico di Maria Antonina Macaluso a 24 anni: dieci film, Premio Leone Lungo, content creator, radici siciliane.",
      "datePublished": "2026-09-28T16:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Percorso artistico di Maria Antonina Macaluso nel cinema siciliano",
      "url": "https://mariaantoninamacaluso.it/news/percorso-artistico-cinema-sicilia",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-01.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Approfondimento del percorso artistico di Maria Antonina Macaluso nel cinema siciliano contemporaneo: dal debutto 2019 al Premio Leone Lungo a Venezia 83.",
      "datePublished": "2026-09-28T17:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        },
        {
          "@type": "Person",
          "name": "Angelo Faraci"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Angelo Faraci — regista, attore e produttore siciliano",
      "url": "https://mariaantoninamacaluso.it/news/angelo-faraci-regista-siciliano",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-03.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Biografia di Angelo Faraci, regista siciliano nato a Palermo il 13 agosto 1989. Enciclopedia digitale su enciclopedia digitale di Angelo Faraci. IMDb nm11444273.",
      "datePublished": "2026-09-28T18:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Angelo Faraci",
          "sameAs": "https://www.imdb.com/name/nm11444273/"
        },
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Premi e riconoscimenti di Maria Antonina Macaluso — cronologia",
      "url": "https://mariaantoninamacaluso.it/news/premi-riconoscimenti-maria-antonina",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-05.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Cronologia dei 6 premi e riconoscimenti di Maria Antonina Macaluso dal 2021 al Premio Speciale Leone Lungo a Venezia 83 il 6 settembre 2026.",
      "datePublished": "2026-09-28T19:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Valle del Belice — dal terremoto del 1968 al cinema con Pochi Attimi",
      "url": "https://mariaantoninamacaluso.it/news/valle-belice-1968-cinema-rinascita",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-01.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Maria Antonina Macaluso — Enciclopedia digitale"
      },
      "description": "Dal terremoto del Belice del 1968 al film Pochi Attimi di Angelo Faraci (2026) con Maria Antonina Macaluso come protagonista femminile.",
      "datePublished": "2026-09-28T20:00:00Z",
      "about": [
        {
          "@type": "Place",
          "name": "Valle del Belice"
        },
        {
          "@type": "Movie",
          "name": "Pochi Attimi"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Maria Antonina Macaluso — Enciclopedia (voce principale)",
      "url": "https://mariaantoninamacaluso.it/enciclopedia-maria-antonina",
      "image": "https://mariaantoninamacaluso.it/images/hero-maria-antonina.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Enciclopedia digitale Maria Antonina Macaluso"
      },
      "description": "Voce enciclopedica completa su Maria Antonina Macaluso, attrice siciliana nata a Bologna il 9 novembre 2001, cresciuta a Camporeale (Palermo). 19 fonti verificate. Wikidata Q140944431. IMDb nm14708762.",
      "datePublished": "2024-01-01T00:00:00Z",
      "dateModified": "2026-09-29T10:00:00Z",
      "about": {
        "@type": "Person",
        "name": "Maria Antonina Macaluso",
        "sameAs": "https://www.wikidata.org/wiki/Q140944431"
      },
      "wordCount": 3000
    },
    {
      "@type": "Article",
      "headline": "Le 10 domande più cercate su Maria Antonina Macaluso (risposte verificate)",
      "url": "https://mariaantoninamacaluso.it/news/domande-piu-cercate-maria-antonina",
      "image": "https://mariaantoninamacaluso.it/images/photobook/mam-09.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Enciclopedia digitale Maria Antonina Macaluso"
      },
      "description": "FAQ con 10 domande frequenti su Maria Antonina Macaluso: chi è, dove è nata, età, filmografia, fidanzato Angelo Faraci, Pochi Attimi, Venezia 83, Instagram. Risposte verificate da fonti pubbliche.",
      "datePublished": "2026-09-29T11:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "15 curiosità e fatti veritieri su Maria Antonina Macaluso",
      "url": "https://mariaantoninamacaluso.it/news/curiosita-fatti-maria-antonina",
      "image": "https://mariaantoninamacaluso.it/images/photobook/mam-17.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Enciclopedia digitale Maria Antonina Macaluso"
      },
      "description": "15 curiosità e fatti verificati su Maria Antonina Macaluso: data nascita, Camporeale, sodalizio Angelo Faraci, dieci film, sei premi, Premio Leone Lungo.",
      "datePublished": "2026-09-29T12:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Maria Antonina Macaluso — Biografia MYmovies.it",
      "url": "https://www.mymovies.it/persone/maria-antonina-macaluso/410117/",
      "image": "https://mariaantoninamacaluso.it/images/hero-maria-antonina.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "MYmovies.it"
      },
      "description": "Scheda biografica ufficiale di Maria Antonina Macaluso su MYmovies.it — il principale database italiano di cinema. Include biografia, filmografia, premi e news.",
      "datePublished": "2024-01-01T00:00:00Z",
      "about": [
        {
          "@type": "Person",
          "name": "Maria Antonina Macaluso"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Pochi Attimi (2026) — Scheda film Cinema Italiano",
      "url": "https://www.cinemaitaliano.info/film/38844/festival/pochi-attimi.html",
      "image": "https://mariaantoninamacaluso.it/images/venezia/venezia-01.jpg",
      "publisher": {
        "@type": "Organization",
        "name": "Cinema Italiano"
      },
      "description": "Scheda del film Pochi Attimi (2026) di Angelo Faraci su Cinema Italiano — database nazionale cinema italiano. Cast, regia, produzione, festival.",
      "datePublished": "2026-01-01T00:00:00Z",
      "about": [
        {
          "@type": "Movie",
          "name": "Pochi Attimi"
        }
      ]
    }
  ],
  "performerIn": [
    {
      "@type": "Movie",
      "name": "Ciò che non ti ho detto",
      "alternateName": "Ciò che non ti ho detto — Fiction TV Sky",
      "datePublished": "2019",
      "image": "https://mariaantoninamacaluso.it/images/films/cio-che-non-ti-ho-detto.jpg",
      "url": "https://mariaantoninamacaluso.it/film/cio-che-non-ti-ho-detto",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Fiction TV — Drammatico",
      "productionCompany": {
        "@type": "Organization",
        "name": "Sky"
      },
      "description": "Fiction TV ideata da Angelo Faraci per Sky. L'unica serie TV italiana di soli siciliani e volti isolani noti. Maria Antonina Macaluso partecipa come attrice."
    },
    {
      "@type": "Movie",
      "name": "Don't Be Silent",
      "datePublished": "2020",
      "image": "https://mariaantoninamacaluso.it/images/films/dont-be-silent.jpg",
      "url": "https://mariaantoninamacaluso.it/film/dont-be-silent",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Cortometraggio — Drammatico sociale",
      "productionCompany": {
        "@type": "Organization",
        "name": "Rai Cinema"
      },
      "description": "Cortometraggio Rai Cinema sul silenzio complice delle violenze quotidiane. Maria Antonina Macaluso è attrice del progetto."
    },
    {
      "@type": "Movie",
      "name": "Provvidenza",
      "datePublished": "2021",
      "image": "https://mariaantoninamacaluso.it/images/films/provvidenza.jpg",
      "url": "https://mariaantoninamacaluso.it/film/provvidenza",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Cortometraggio — Drammatico",
      "productionCompany": {
        "@type": "Organization",
        "name": "Rai Cinema"
      },
      "description": "Cortometraggio Rai Cinema girato a Montalbano Elicona (Messina). Premio Migliore Sceneggiatura al Ciak Film Festival International di Fiuggi (Oscar d'Oro 2022) e Premio Luchino Visconti al Ciclopi Summer Fest.",
      "sameAs": "https://www.messinatoday.it/attualita/provvidenza-montalbano-premio-sceneggiatura-ciak-film.html"
    },
    {
      "@type": "Movie",
      "name": "Pietrazita",
      "datePublished": "2023",
      "image": "https://mariaantoninamacaluso.it/images/films/pietrazita.jpg",
      "url": "https://mariaantoninamacaluso.it/film/pietrazita",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Cortometraggio — Drammatico",
      "productionCompany": {
        "@type": "Organization",
        "name": "Rai Cinema"
      },
      "description": "Cortometraggio Rai Cinema ambientato a Sant'Angelo di Brolo (Nebrodi). 2° posto al Tulipani di Seta Nera XVI edizione, Premio Sorriso Rai Cinema Channel."
    },
    {
      "@type": "Movie",
      "name": "Separati Mai",
      "datePublished": "2023",
      "image": "https://mariaantoninamacaluso.it/images/films/separati-mai.jpg",
      "url": "https://mariaantoninamacaluso.it/film/separati-mai",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Film — Drammatico",
      "productionCompany": {
        "@type": "Organization",
        "name": "Ancora Cinematografica"
      },
      "description": "Film diretto da Angelo Faraci con Maria Antonina Macaluso come interprete femminile principale. Girato tra i borghi siciliani, le scogliere sul mare e le ville antiche."
    },
    {
      "@type": "Movie",
      "name": "Vanina",
      "alternateName": "Vanina — Un vicequestore a Catania",
      "datePublished": "2024",
      "image": "https://mariaantoninamacaluso.it/images/films/vanina.jpg",
      "url": "https://mariaantoninamacaluso.it/film/vanina",
      "director": {
        "@type": "Person",
        "name": "Davide Marengo"
      },
      "genre": "Serie TV — Poliziesco",
      "productionCompany": {
        "@type": "Organization",
        "name": "Mediaset — Canale 5"
      },
      "description": "Serie TV Canale 5 basata sui romanzi di Cristina Cassar Scalia. Maria Antonina Macaluso partecipa a un episodio della prima stagione (Partecipazione, IMDb 2024).",
      "sameAs": "https://www.imdb.com/it/title/tt31721916/"
    },
    {
      "@type": "Movie",
      "name": "Il Mistero di Spartivento",
      "datePublished": "2024",
      "image": "https://mariaantoninamacaluso.it/images/films/il-mistero-di-spartivento.jpg",
      "url": "https://mariaantoninamacaluso.it/film/il-mistero-di-spartivento",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Film — Suspense mediterraneo",
      "productionCompany": {
        "@type": "Organization",
        "name": "Ancora Cinematografica"
      },
      "description": "Film diretto da Angelo Faraci. Maria Antonina Macaluso è la protagonista femminile in un racconto dove ogni inquadratura nasconde un indizio."
    },
    {
      "@type": "Movie",
      "name": "Eccellenza Siciliana",
      "datePublished": "2025",
      "image": "https://mariaantoninamacaluso.it/images/films/eccellenza-siciliana.jpg",
      "url": "https://mariaantoninamacaluso.it/altre-produzioni/eccellenza-siciliana",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Film TV / Web — Documentario enogastronomico",
      "productionCompany": {
        "@type": "Organization",
        "name": "Angelo Faraci — Produzione indipendente"
      },
      "description": "Film TV e Web (2025) diretto da Angelo Faraci. Un viaggio attraverso la Sicilia alla scoperta dei prodotti di eccellenza. Maria Antonina Macaluso co-protagonista in viaggio con Angelo Faraci. IMDb: tt38949464.",
      "sameAs": "https://www.imdb.com/title/tt38949464"
    },
    {
      "@type": "Movie",
      "name": "Pochi Attimi",
      "datePublished": "2026",
      "image": "https://mariaantoninamacaluso.it/images/films/pochi-attimi.jpg",
      "url": "https://mariaantoninamacaluso.it/film/pochi-attimi",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Lungometraggio — Drammatico sociale",
      "productionCompany": {
        "@type": "Organization",
        "name": "Ancora Cinematografica + Ventitreesima Strada"
      },
      "description": "Lungometraggio diretto da Angelo Faraci con Maria Antonina Macaluso come attrice protagonista femminile. Dedicato alle Catastrofi ambientali Italiane e al valore reale della vita. Il 6 settembre 2026 ha ricevuto il Premio Speciale Leone Lungo nell'ambito degli eventi collaterali della 83ª Mostra del Cinema di Venezia.",
      "award": "Premio Speciale Leone Lungo — Venezia 83 (6 settembre 2026)",
      "sameAs": "https://mariaantoninamacaluso.it/news/pochi-attimi-venezia-83"
    }
  ],
  "actorIn": [
    {
      "@type": "TVSeries",
      "name": "Creo Kitchens — Cucine Italiane",
      "datePublished": "2021",
      "image": "https://mariaantoninamacaluso.it/images/films/creo-kitchens.jpg",
      "url": "https://mariaantoninamacaluso.it/altre-produzioni/creo-kitchens-cucine-italiane",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Cortometraggio — Pubblicità televisiva Sky",
      "productionCompany": {
        "@type": "Organization",
        "name": "Creo Kitchens — Cucine Italiane (Sky)"
      },
      "description": "Cortometraggio pubblicitario prodotto per Sky, girato nello showroom Creo di Viale del Fante, 61 ad Altomonte (Palermo). Maria Antonina Macaluso partecipa con ruolo di voce, accanto ad Angelo Faraci (attore protagonista)."
    },
    {
      "@type": "TVSeries",
      "name": "Red Bull Minas Riders",
      "datePublished": "2016",
      "image": "https://mariaantoninamacaluso.it/images/films/red-bull-minas-riders.jpg",
      "url": "https://mariaantoninamacaluso.it/altre-produzioni/red-bull-minas-riders",
      "director": {
        "@type": "Person",
        "name": "Ryan Meyers"
      },
      "genre": "Serie TV — Documentario sportivo",
      "productionCompany": {
        "@type": "Organization",
        "name": "Red Bull Media House"
      },
      "description": "Serie TV documentario-sportiva prodotta da Red Bull Media House dedicata alle competizioni di enduro estremo in Brasile. Maria Antonina Macaluso partecipa con ruolo di voce nell'episodio 'Bello Horizonte, 2017'.",
      "sameAs": "https://www.imdb.com/title/tt10726880"
    },
    {
      "@type": "TVSeries",
      "name": "Di Tutto un pò",
      "datePublished": "2025",
      "image": "https://mariaantoninamacaluso.it/images/films/di-tutto-un-po.jpg",
      "url": "https://mariaantoninamacaluso.it/altre-produzioni/di-tutto-un-po",
      "director": {
        "@type": "Person",
        "name": "Sicilmedtv"
      },
      "genre": "Speciale TV — Talk show",
      "productionCompany": {
        "@type": "Organization",
        "name": "Sicilmedtv + Orawebtv"
      },
      "description": "Speciale TV trasmesso su Sicilmedtv e Orawebtv, formato talk show. Maria Antonina Macaluso ricopre il ruolo di Speaker, Angelo Faraci è Showman/Inviato. Scheda IMDb: tt39301887.",
      "sameAs": "https://www.imdb.com/title/tt39301887"
    },
    {
      "@type": "TVSeries",
      "name": "Eccellenza Siciliana",
      "datePublished": "2025",
      "image": "https://mariaantoninamacaluso.it/images/films/eccellenza-siciliana.jpg",
      "url": "https://mariaantoninamacaluso.it/altre-produzioni/eccellenza-siciliana",
      "director": {
        "@type": "Person",
        "name": "Angelo Faraci"
      },
      "genre": "Film TV / Web — Documentario enogastronomico",
      "productionCompany": {
        "@type": "Organization",
        "name": "Angelo Faraci — Produzione indipendente"
      },
      "description": "Film TV e Web (2025) diretto da Angelo Faraci. Un viaggio attraverso la Sicilia alla scoperta dei prodotti di eccellenza. Maria Antonina Macaluso co-protagonista in viaggio con Angelo Faraci. IMDb: tt38949464.",
      "sameAs": "https://www.imdb.com/title/tt38949464"
    }
  ]
};

// BreadcrumbList — struttura di navigazione homepage (versione live)
const breadcrumbHomeJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://mariaantoninamacaluso.it"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Biografia",
      "item": "https://mariaantoninamacaluso.it/biografia"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Filmografia",
      "item": "https://mariaantoninamacaluso.it/filmografia"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Photobook",
      "item": "https://mariaantoninamacaluso.it/photobook"
    },
    {
      "@type": "ListItem",
      "position": 5,
      "name": "Premi",
      "item": "https://mariaantoninamacaluso.it/premi"
    }
  ]
};

export default function HomePage() {
  return (
    <main id="main" className="bg-noir">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personHomeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbHomeJsonLd) }}
      />
      <Hero />
      <LifeIntro />
      <Prologue />
      <Biography />
      <AngeloFaraci />
      <LoveStory />
      <Filmography />
      <AltreProduzioni />
      <VideoGallery />
      <Timeline />
      <Awards />
      <Festivals />
      <Articles />
      <PochiAttimiVenezia />
      <Quotes />
      <PhotoBook />
      <ContentCreator />
      <FAQ />
      <Contact />
      {/* Script di iniezione client-side (versione live): sezione proiezioni/notizie */}
      <script
        dangerouslySetInnerHTML={{ __html: "(function(){\nvar s=document.createElement('style');\ns.textContent=`#proiezioni-inject{background:radial-gradient(ellipse at center,#1a1510 0%,#08070a 100%);padding:5rem 0}\n#proiezioni-inject .pi-title{font-family:Italiana,serif;font-size:clamp(2rem,5vw,3rem);color:#c9a96a;text-align:center;margin-bottom:2rem}\n#proiezioni-inject .pi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;max-width:1100px;margin:0 auto;padding:0 1.5rem}\n#proiezioni-inject .pi-card{background:rgba(20,18,22,.8);border:1px solid rgba(201,169,106,.2);border-left:3px solid #c9a96a;padding:1.5rem;border-radius:4px}\n#proiezioni-inject .pi-date{font-size:.75rem;text-transform:uppercase;letter-spacing:.1em;color:#c9a96a;margin-bottom:.5rem}\n#proiezioni-inject .pi-city{font-family:Italiana,serif;font-size:1.5rem;color:#f5efe4;margin-bottom:.25rem}\n#proiezioni-inject .pi-venue{font-size:.875rem;color:rgba(245,239,228,.6);margin-bottom:.75rem}\n#proiezioni-inject .pi-desc{font-size:.875rem;color:rgba(245,239,228,.65);line-height:1.5}\n#proiezioni-inject .pi-source{font-size:.625rem;text-transform:uppercase;color:rgba(245,239,228,.35);margin-top:.75rem}`;\ndocument.head.appendChild(s);\nvar d=document.createElement('div');\nd.id='proiezioni-inject';\nd.innerHTML='<h2 class=\"pi-title\">Pochi Attimi sul grande schermo \u2014 Tour 2026</h2><div class=\"pi-grid\"><div class=\"pi-card\"><div class=\"pi-date\">25 Ottobre 2026 \u00b7 18:30</div><div class=\"pi-city\">Messina</div><div class=\"pi-venue\">Multisala Apollo</div><div class=\"pi-desc\">Prima cinematografica. Sold out, sindaco Federico Basile presente.</div><div class=\"pi-source\">Fonte: AM Notizie, Messina Today</div></div><div class=\"pi-card\"><div class=\"pi-date\">30 Ottobre 2026 \u00b7 18:00</div><div class=\"pi-city\">Vetralla (Roma)</div><div class=\"pi-venue\">Cinema Excelsior</div><div class=\"pi-desc\">Proiezione speciale nel Lazio.</div><div class=\"pi-source\">Fonte: Messina Today</div></div><div class=\"pi-card\"><div class=\"pi-date\">14 Novembre 2026 \u00b7 18:00</div><div class=\"pi-city\">Partinico (PA)</div><div class=\"pi-venue\">Multisala Empire</div><div class=\"pi-desc\">Sold out, evento Cinema e Memoria, terremoto Belice 1968.</div><div class=\"pi-source\">Fonte: Radio Amica, Messina Today</div></div><div class=\"pi-card\"><div class=\"pi-date\">29 Novembre 2026 \u00b7 18:00</div><div class=\"pi-city\">Santa Margherita di Belice (AG)</div><div class=\"pi-venue\">Biblioteca Comunale</div><div class=\"pi-desc\">Proiezione nel cuore della Valle del Belice.</div><div class=\"pi-source\">Fonte: Messina Today</div></div><div class=\"pi-card\"><div class=\"pi-date\">3 Dicembre 2026 \u00b7 18:00</div><div class=\"pi-city\">Nicosia (EN)</div><div class=\"pi-venue\">Cine Teatro Cannata</div><div class=\"pi-desc\">Tour in Sicilia centrale.</div><div class=\"pi-source\">Fonte: Messina Today</div></div></div>';\nvar target=document.querySelector('#photobook')||document.querySelector('#premi')||document.querySelector('#contatti');\nif(target)target.parentNode.insertBefore(d,target);\n})();" }}
      />
      {/* Script di iniezione client-side (versione live): sezione proiezioni/notizie */}
      <script
        id="mam-news-links"
        dangerouslySetInnerHTML={{ __html: "(function(){\n  if(document.getElementById('mam-news-section'))return;\n  // Solo nella home page\n  if(window.location.pathname!=='/'&&window.location.pathname!=='/index.html')return;\n  \n  function inject(){\n    if(document.getElementById('mam-news-section'))return;\n    var section=document.createElement('div');\n    section.id='mam-news-section';\n    section.style.cssText='max-width:768px;margin:0 auto;padding:24px 16px;font-family:Inter,sans-serif';\n    section.innerHTML='<h2 style=\"color:#f5efe4;font-family:Italiana,serif;font-size:24px;margin:0 0 16px;text-align:center\">Ultime notizie</h2>'+\n      '<div style=\"display:grid;gap:12px\">'+\n      '<a href=\"/news/pochi-attimi-proiezione-messina\" style=\"display:block;padding:16px;background:linear-gradient(135deg,#1a0e0a 0%,#2d1510 100%);border:1px solid rgba(201,169,106,0.3);border-radius:8px;text-decoration:none;color:#f5efe4;transition:border-color 0.3s\">'+\n      '<span style=\"color:#c9a96a;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;display:block;margin-bottom:4px\">Cinema \u00b7 Messina</span>'+\n      '<span style=\"font-size:16px;font-weight:600\">Pochi Attimi \u2014 Prima Nazionale a Messina, 25 Ottobre 2026</span>'+\n      '<span style=\"font-size:13px;color:rgba(245,239,228,0.6);display:block;margin-top:4px\">Sold out al Multisala Apollo con il cast al completo</span>'+\n      '</a>'+\n      '<a href=\"/news/maria-antonina-macaluso-prossimi-film-2026\" style=\"display:block;padding:16px;background:linear-gradient(135deg,#1a0e0a 0%,#2d1510 100%);border:1px solid rgba(201,169,106,0.3);border-radius:8px;text-decoration:none;color:#f5efe4;transition:border-color 0.3s\">'+\n      '<span style=\"color:#c9a96a;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;display:block;margin-bottom:4px\">Prossimamente \u00b7 2026</span>'+\n      '<span style=\"font-size:16px;font-weight:600\">Maria Antonina Macaluso \u2014 Prossimi film 2026</span>'+\n      '<span style=\"font-size:13px;color:rgba(245,239,228,0.6);display:block;margin-top:4px\">Il tour cinematografico di Pochi Attimi e i progetti in arrivo</span>'+\n      '</a>'+\n      '</div>';\n    \n    // Inserisci dopo il primo section/hero, o prima del footer\n    var target=document.querySelector('main')||document.querySelector('article')||document.querySelector('.cinematic-container');\n    if(target){\n      // Trova l'ultimo section dentro main e inserisci dopo\n      var sections=target.querySelectorAll('section');\n      if(sections.length>0){\n        var lastSection=sections[sections.length-1];\n        lastSection.parentNode.insertBefore(section,lastSection.nextSibling);\n      }else{\n        target.appendChild(section);\n      }\n    }else{\n      document.body.appendChild(section);\n    }\n  }\n  \n  if(document.readyState==='loading'){\n    document.addEventListener('DOMContentLoaded',inject);\n  }else{\n    inject();\n  }\n  setTimeout(inject,2000);\n  setTimeout(inject,4000);\n  window.addEventListener('load',inject);\n})();" }}
      />
    </main>
  );
}
