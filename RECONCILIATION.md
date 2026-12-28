# RECONCILIATION main ↔ gh-pages (28 dicembre 2026)

## Perché questo documento esiste

Il sito **mariaantoninamacaluso.it** è pubblicato su GitHub Pages dal branch `gh-pages`
(export statico di Next.js). Tra il 22/11 e il 28/12/2026 `gh-pages` ha ricevuto 8 commit
(contributi a mano e rebuild) il cui **sorgente non era mai stato committato su `main`:
il sorgente era andato perso**. Un rebuild da `main` avrebbe cancellato contenuti e SEO.

Questa riconciliazione riporta TUTTO lo stato live dentro il sorgente `main`, così un
rebuild non perde più nulla. **Verifica completata il 28/12/2026: build da main ≈ live.**

## Cosa è stato riconciliato (main ← live gh-pages)

### Asset statici (public/)
1. `sw.js` → **v18-20261227** (network-first per navigation, precache traduzioni, skipWaiting+claim, messaggio MAM-SW-RELOAD)
2. `translations/*.json` → 14 lingue complete (14-24 KB ciascuna; prima 1-5 KB)
3. `intro-loader.js` → intro cinematica client-side (id `mam-intro-overlay`, salto per bot/bfcache/reduced-motion)
4. `af-link-fix.js` → fix difensivo link Angelo Faraci + pulizia footer
5. `js/auto-refresh.js` → hard refresh automatico quando cambia `/version.json`
6. `version.json` → versione live corrente (usata da auto-refresh)
7. `images/intro/camporeale-borgo.jpg` → foto della sezione "The life of Maria Antonina"
8. `robots.txt` → versione live (Allow espliciti, Disallow `?nocache=`/`?v=`, Crawl-delay 1, 3 sitemap)
9. `sitemap.xml` / `sitemap-images.xml` / `sitemap-news.xml` → versioni live (152 URL, hreflang su homepage)
10. `news/index.html` → pagina indice News (HTML standalone scritta a mano, autosufficiente, 30 card)

### Sorgente (src/)
11. `layout.tsx`:
    - rimossa `<IntroAnimation />` SSR (l'intro è ora solo client-side via `/intro-loader.js`:
      **1 solo h1 per pagina**, bot vedono subito il contenuto)
    - aggiunti script `/js/auto-refresh.js` (fine head), `/intro-loader.js` (inizio body), `/af-link-fix.js` (fine body)
    - `@graph` sostituito con la versione live a 9 nodi (Person Michelangelo **+ Person Maria Antonina
      standalone**, Organization con member, 5 WebSite con @id/about/publisher, ImageObject con creditText/license)
    - `msvalidate.01` → `3F24CDA7FBFADC02A9222620B58B547C` (valore reale, prima c'era la chiave IndexNow)
    - robots meta senza `noarchive`; aggiunti meta `cache-control`/`pragma`/`expires`
    - description/keywords tornate ai valori layout (la descrizione breve e le 14 keyword
      sono a livello pagina homepage, come nel live)
12. `page.tsx` (homepage):
    - metadata live: descrizione breve + 14 keyword estese (incluse "sito ufficiale",
      "Ancora Cinematografica", "Gold Events", "The Independent Ledger")
    - aggiunti JSON-LD **Person potenziato** (sibling Michelangelo, 16 immagini) e **BreadcrumbList**
    - aggiunti i 2 script di iniezione client-side del live: sezione **"Pochi Attimi sul
      grande schermo — Tour 2026"** (5 date: Messina, Vetralla, Partinico, S. Margherita
      di Belice, Nicosia) e **"Ultime notizie"** (anteprime news)
    - aggiunta sezione **`life-intro`** ("The life of Maria Antonina", foto Camporeale) tra Hero e Prologo
    - rimossa sezione `prossime-proiezioni` (non più pubblica nel live)
13. **16 pagine news ricreate** da live (SEO long-tail): angelo-faraci-amore, camporeale-sicilia,
    debutto-cinema-2019, eta-biografia (unica con FAQ pagina-specifica a 3 domande), fiction-tv-serie,
    fiuggi-premio-attrice, imdb-scheda-filmografia, instagram-social, misure-altezza, palermo-sicilia-citta,
    prossimi-film-2026, rai-cinema-cortometraggi, taormina-red-carpet, venezia-83-mostra-cinema,
    wikidata-q140944431 + allineamento titoli su 5 news esistenti (truncation live verbatim)
14. `data.ts`: aggiunti 2 video YouTube (Trailer Pochi Attimi d3FyNXumujQ, Il Mistero di
    Spartivento V9VtF5Zm-vg)
15. `angelo-faraci/page.tsx`: aggiunto Person potenziato (come homepage)
16. `biografia/page.tsx` → title absolute + desc live; `photobook`, `enciclopedia`, `filmografia` → desc live
17. **eliminate** le route `src/app/robots.ts` e `src/app/sitemap.ts` (i file statici in `public/`
    li sostituiscono — versione live verbatim, con commenti e Crawl-delay non esprimibili via MetadataRoute)

### next.config.ts
18. `output: "export"` (il sito vive SOLO su GitHub Pages; i vecchi deploy Vercel sono stati
    eliminati). Il workflow `.github/workflows-templates/pages-deploy.yml` resta compatibile
    (il suo sed su output è idempotente).

## Verifica di riconciliazione (28/12/2026)

Confronto semantico build-da-main vs gh-pages live (`scripts` della sessione):
- 19 pagine top-level: **title, description, h1, h2, keyword e blocchi JSON-LD (tipo e conteggio) identici**
  — le uniche differenze residue sono l'escaping `&#x27;` dell'apostrofo nel builder (contenuto identico)
- 30 pagine news: JSON-LD e h1 identici; titoli identici (inclusi i troncati con "...")
- pagine detail (photo/film/tag/altre-produzioni): identiche
- asset statici: tutti presenti e identici al live (sw v18, traduzioni, robots, sitemap, indice news)

## Come si pubblica (PROCEDURA UFFICIALE)

```bash
git checkout main
npm install --legacy-peer-deps
NEXT_TELEMETRY_DISABLED=1 NEXT_PUBLIC_SITE_URL=https://mariaantoninamacaluso.it npx next build
# out/ contiene l'export statico
# eventuale bump: echo '{"version":"<data>","deploy":"<data>","changes":"..."}' > public/version.json
# copia CNAME (già in public/CNAME) e .nojekyll:
touch out/.nojekyll
# poi pubblicare SOLO DOPO un confronto con il live attuale (vedi sotto)
git subtree push / oppure copiare out/ sul branch gh-pages
```

**REGOLA D'ORO**: prima di sovrascrivere `gh-pages`, confrontare sempre il nuovo `out/`
con il live (`git show origin/gh-pages:<file>`) pagina per pagina. Il tag
`live-2026-12-28` su gh-pages conserva lo stato pre-riconciliazione per rollback.

## Differenze note e accettate (build vs live)
- chunk `_next/static/*` e payload RSC: hash diversi (bundler/versione Next differenti) — irrilevanti
- apostrofi in meta description/title codificati `&#x27;` dal builder più recente — contenuto identico
- i `.rsc`/`.meta`/`.body` residui su gh-pages sono artefatti della build vecchia (inerti)
