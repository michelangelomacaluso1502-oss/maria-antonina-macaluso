"use client";

import { motion } from "framer-motion";

/**
 * LifeIntro — "The life of Maria Antonina" (sezione id="life-intro")
 * Introduzione cinematografica tra l'Hero e il Prologo: borgo di Camporeale
 * a schermo intero con titolo bilingue e invito allo scroll.
 * Riprende la sezione presente nella versione live del 26-28/12/2026.
 */
export default function LifeIntro() {
  return (
    <section
      id="life-intro"
      className="relative w-full overflow-hidden bg-noir"
      aria-label="The life of Maria Antonina — introduzione cinematografica"
    >
      <div className="relative h-[70vh] min-h-[500px] w-full md:h-[80vh]">
        {/* Foto del borgo — fade-in con lenta scala */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <img
            src="/images/intro/camporeale-borgo.jpg"
            alt="Camporeale — borgo siciliano nelle montagne della provincia di Palermo"
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        {/* Gradienti cinematografici */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir via-noir/50 to-noir/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-noir/60 via-transparent to-noir/60" />

        {/* Titolo centrato */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="cinematic-container w-full text-center">
            <motion.div
              className="mx-auto max-w-4xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <span className="pill-cinema mb-6 inline-block">
                <span>UNA VITA FILM</span>
              </span>
              <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="block italic text-gradient-gold">The life of</span>
                <span className="block">Maria Antonina</span>
              </h2>
              <motion.p
                className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-cream/80 sm:text-lg md:text-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              >
                Da Bologna a Camporeale, dalla vita quotidiana al cinema. Una vita film.
              </motion.p>
              <motion.div
                className="mx-auto mt-8 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: "100%", opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              />
            </motion.div>
          </div>
        </div>

        {/* Vignettatura radiale */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(8, 7, 10, 0.6) 100%)" }}
        />
      </div>

      {/* Invito allo scroll */}
      <div className="relative -mt-1 bg-noir py-8">
        <div className="cinematic-container text-center">
          <div className="reveal">
            <p className="text-xs uppercase tracking-cinema text-gold/70">
              Scorri per scoprire la biografia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
