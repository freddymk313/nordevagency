"use client";
import { HERO_CONTENT } from "@/content";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, Star } from "lucide-react";
import Link from "next/link";

const lineParent: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const lineChild: Variants = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative flex min-h-screen items-center overflow-hidden bg-background"
    >
      {/* Lueur radiale animée utilisant ton dégradé CSS */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: "var(--gradient-radial-glow)" }}
      />

      {/* Grille subtile adaptée à ta couleur de bordure */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-border-hero) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border-hero) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-muted/70 px-4 py-1.5 text-xs font-medium text-ink sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-green-accent"
          />
          <span className="truncate">{HERO_CONTENT.pill}</span>
        </motion.div>

        <motion.div
          variants={lineParent}
          initial="hidden"
          animate="show"
          className="font-display text-[clamp(34px,6vw,74px)] font-semibold leading-[1.02] tracking-tight"
        >
          <motion.span variants={lineChild} className="text-muted-foreground">
            Faites en quelques minutes
          </motion.span>{" "}
          <motion.span variants={lineChild} className="text-muted-foreground">
            ce qui vous prend
          </motion.span>{" "}
          <motion.span
            variants={lineChild}
            className="relative inline-block text-foreground"
          >
            des heures.
          </motion.span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.45, ease: "easeOut" }}
          className="mx-auto mt-7 max-w-155 text-balance font-sans text-base leading-relaxed text-ink sm:text-lg"
        >
          Site web, application mobile, automatisation et assistants IA : nous mettons le numérique au service de votre travail, quel que soit votre secteur.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Link href="#contact">
            <button
              // className="bg- text-sm text-white pl-8 pr-2 py-2 rounded-full hover:bg-black transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1  group"
              className="*animate-pulse-glow-green font-display flex items-center gap-4 justify-center rounded-full bg-green-accent pl-6 py-2 md:py-2.5 pr-3.5 text-sm font-bold text-black transition-transform *hover:scale-105 active:scale-95"
            >
              <span className="">Diagnostic gratuit</span>
              <span className="bg-background w-9 h-9 rounded-full flex items-center justify-center text-black group-hover:bg-gray-100 transition-colors">
                <svg
                  className="w-5 h-5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>
          </Link>

          <Link
            href="#portfolio"
            className="inline-flex items-center justify-center rounded-full border border-border bg-transparent px-7 py-4 text-base font-semibold text-foreground transition-colors hover:bg-background"
          >
            Voir nos réalisations
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-muted-foreground sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5">
            {/* Étoile utilisant ton vert */}
            <Star className="h-3.5 w-3.5 fill-green-accent text-green-accent" />
            Support direct sur WhatsApp
          </span>
          <span className="hidden opacity-25 sm:inline">|</span>
          <span>Outils pensés pour les connexions lentes</span>
        </motion.div>
      </div>

      {/* Flèche de scroll utilisant ta couleur de texte secondaire */}
      <motion.a
        href="#trust"
        aria-label="Faire défiler vers le bas"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
