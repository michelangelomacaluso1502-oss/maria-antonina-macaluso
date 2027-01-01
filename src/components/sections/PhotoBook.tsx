"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PHOTOBOOK_FULL } from "@/lib/data";
import { Reveal } from "@/components/cinematic/Reveal";
import SectionHeading from "./SectionHeading";

/**
 * PhotoBook — Griglia uniforme responsive (stile Vercel, foto compatte)
 *
 * Photo Book unico (2027-01-01): le pagine singole /photo/N non esistono più.
 * - withLightbox (pagina /photobook): clic = visore integrato sulla stessa pagina,
 *   deep-link #foto-<immagine>, frecce/Esc, swipe.
 * - default (homepage e altre sezioni): ogni scatto punta a /photobook#foto-<immagine>.
 */

type PhotoItem = (typeof PHOTOBOOK_FULL)[number];

/** token univoco per il deep-link: nome file immagine senza estensione (mam-51, venezia-03…) */
export function photoToken(src: string): string {
  const s = src.substring(src.lastIndexOf("/") + 1);
  return s.replace(/\.\w+$/, "");
}

/* ------------------------------------------------------------------ visore */

function PhotoLightbox({
  list,
  cur,
  onNav,
  onClose,
}: {
  list: PhotoItem[];
  cur: number;
  onNav: (d: number) => void;
  onClose: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const touchX = useRef<number | null>(null);
  const photo = list[cur];

  useEffect(() => setLoaded(false), [cur]);

  const cap = photo.title || `Scatto ${photo.id}`;
  const prev = list[(cur - 1 + list.length) % list.length];
  const next = list[(cur + 1) % list.length];

  const btn =
    "fixed w-[46px] h-[46px] rounded-full border border-[rgba(243,236,220,0.35)] bg-[rgba(18,18,22,0.72)] text-[#f3ecdc] text-[21px] leading-[44px] text-center cursor-pointer select-none transition-[background,border-color,color] duration-200 hover:bg-[#c4a054] hover:border-transparent hover:text-[#141416]";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visore Photo Book"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(9,9,11,0.95)] backdrop-blur-[8px] cursor-zoom-out"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        if (e.touches.length === 1) touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 48) onNav(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="relative max-w-[96vw] max-h-[92vh] cursor-default">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          alt={photo.alt}
          decoding="async"
          className="block max-w-[94vw] max-h-[84vh] w-auto h-auto mx-auto object-contain rounded-md shadow-[0_25px_80px_rgba(0,0,0,0.65)] transition-opacity duration-[250ms]"
          style={{ opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
        <div className="text-center text-[#f3ecdc] mt-3.5 text-xs uppercase tracking-[0.14em] cursor-default">
          {cap} — {cur + 1} di {list.length}
        </div>
      </div>
      <button
        type="button"
        aria-label="Foto precedente"
        title="Precedente"
        className={`${btn} left-3.5 top-1/2 -translate-y-1/2`}
        onClick={(e) => {
          e.stopPropagation();
          onNav(-1);
        }}
      >
        &#8249;
      </button>
      <button
        type="button"
        aria-label="Foto successiva"
        title="Successiva"
        className={`${btn} right-3.5 top-1/2 -translate-y-1/2`}
        onClick={(e) => {
          e.stopPropagation();
          onNav(1);
        }}
      >
        &#8250;
      </button>
      <button
        type="button"
        aria-label="Chiudi il visore"
        title="Chiudi"
        className={`${btn} top-4 right-4 text-[17px]`}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        &#10005;
      </button>
      {/* preload dei vicini */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={prev.src} alt="" width={1} height={1} className="hidden" aria-hidden decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={next.src} alt="" width={1} height={1} className="hidden" aria-hidden decoding="async" />
    </div>
  );
}

/* ------------------------------------------------------------------ griglia */

export default function PhotoBook({
  compact = false,
  withLightbox = false,
}: {
  compact?: boolean;
  withLightbox?: boolean;
}) {
  const list = compact ? PHOTOBOOK_FULL.slice(0, 12) : PHOTOBOOK_FULL;
  const [cur, setCur] = useState(-1);
  const pushed = useRef(false);

  const nav = useCallback(
    (d: number) => {
      setCur((c) => {
        if (c < 0) return c;
        const n = (c + d + list.length) % list.length;
        if (pushed.current) {
          try {
            history.replaceState({ lb: 1 }, "", `#foto-${photoToken(list[n].src)}`);
          } catch {}
        }
        return n;
      });
    },
    [list]
  );

  const close = useCallback(() => {
    setCur((c) => {
      if (c < 0) return c;
      if (pushed.current) {
        pushed.current = false;
        try {
          history.back();
          return c; // il popstate chiude
        } catch {}
      }
      return -1;
    });
  }, []);

  const open = useCallback(
    (i: number) => {
      setCur(i);
      pushed.current = true;
      try {
        history.pushState({ lb: 1 }, "", `#foto-${photoToken(list[i].src)}`);
      } catch {
        pushed.current = false;
      }
    },
    [list]
  );

  /* tastiera: Esc chiude, frecce navigano */
  useEffect(() => {
    if (cur < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") nav(-1);
      else if (e.key === "ArrowRight") nav(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cur, close, nav]);

  /* tasto indietro / popstate chiude il visore */
  useEffect(() => {
    const onPop = () => {
      pushed.current = false;
      setCur((c) => (c >= 0 ? -1 : c));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /* deep-link iniziale: /photobook#foto-<immagine> */
  useEffect(() => {
    if (!withLightbox) return;
    const m = /^#foto-(.+)$/.exec(window.location.hash || "");
    if (m) {
      const i = list.findIndex((p) => photoToken(p.src) === m[1]);
      if (i >= 0) setCur(i); // niente pushState: l'hash è già nell'URL
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* blocco scroll pagina quando il visore è aperto */
  useEffect(() => {
    document.documentElement.style.overflow = cur >= 0 ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [cur]);

  return (
    <section id="photobook" className="bg-section-alt py-20 md:py-28">
      <div className="cinematic-container">
        <SectionHeading
          eyebrow="Photo Book"
          title="Novanta scatti"
          subtitle="Un archivio visivo dell'attrice siciliana"
        />
        {/* Griglia uniforme responsive — foto thumbnail compatte su tutti i device
            Mobile: 5 colonne / Tablet: 8 / Desktop: 12 */}
        <div className="photobook-grid grid grid-cols-5 gap-1 sm:grid-cols-8 sm:gap-1 md:grid-cols-12 md:gap-1.5">
          {list.map((p, i) => {
            const href = withLightbox ? p.src : `/photobook#foto-${photoToken(p.src)}`;
            const inner = (
              <figure className="relative aspect-square">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:brightness-110"
                />
                <figcaption className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-noir/80 via-transparent to-transparent p-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="text-[8px] uppercase tracking-wide-sm text-cream/90 md:text-[9px]">{p.title}</span>
                </figcaption>
              </figure>
            );
            return (
              <Reveal key={p.id} delay={(i % 8) * 30}>
                {withLightbox ? (
                  <a
                    href={href}
                    className="group block overflow-hidden bg-smoke rounded-sm md:rounded-md"
                    aria-label={p.alt}
                    onClick={(e) => {
                      e.preventDefault();
                      open(i);
                    }}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    href={href}
                    className="group block overflow-hidden bg-smoke rounded-sm md:rounded-md"
                    aria-label={p.alt}
                  >
                    {inner}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>

        {compact && (
          <Reveal className="mt-10 text-center">
            <Link href="/photobook" className="btn-cinema">
              Guarda tutti i 90 scatti <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        )}
      </div>
      {withLightbox && cur >= 0 && (
        <PhotoLightbox list={list} cur={cur} onNav={nav} onClose={close} />
      )}
    </section>
  );
}
