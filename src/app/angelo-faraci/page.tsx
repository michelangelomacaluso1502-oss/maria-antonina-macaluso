import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import AngeloFaraci from "@/components/sections/AngeloFaraci";
import { ANGELO_FARACI } from "@/lib/data";
import SeoBoost from "@/components/site/SeoBoost";

export const metadata: Metadata = {
  title: "Angelo Faraci",
  description:
    "Angelo Faraci — regista, attore, produttore nato a Palermo il 13 agosto 1989. Regista di sei film con Maria Antonina Macaluso.",
  alternates: { canonical: "/angelo-faraci" },
};

// Person potenziato (versione live) — entità con sibling Michelangelo e galleria immagini
const personEnhancedJsonLd = {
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

export default function AngeloFaraciPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personEnhancedJsonLd) }}
      />
      <SeoBoost
        items={[
          { label: "Home", path: "/" },
          { label: "Angelo Faraci" },
        ]}
      />
      <PageHero
        eyebrow="Angelo Faraci"
        title="Regista, Attore, Produttore"
        subtitle={`Nato a Palermo il 13 agosto 1989 · Enciclopedia digitale: ${ANGELO_FARACI.site.replace("https://", "")}`}
        breadcrumb={[{ label: "Angelo Faraci" }]}
      />
      <AngeloFaraci />
    </main>
  );
}
