"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { HERO_CONTENT } from "@/content";

const lineParent: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const lineChild: Variants = {
  hidden: { y: 14, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-112px)] items-center overflow-hidden bg-background py-16 sm:py-24"
    >
      {/* Grille subtile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-border-hero) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border-hero) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 76%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-muted/70 px-4 py-1.5 text-xs font-medium text-[#525252] sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-green-accent"
          />
          <span className="truncate">{HERO_CONTENT.pill}</span>
        </motion.div>

        <motion.h1
          variants={lineParent}
          initial="hidden"
          animate="show"
          className="font-display text-[clamp(34px,6vw,74px)] font-semibold leading-[1.04] tracking-[-0.025em]"
        >
          <motion.span
            variants={lineChild}
            className="block text-foreground/55"
          >
            {HERO_CONTENT.line1}
          </motion.span>
          <motion.span
            variants={lineChild}
            className="block text-foreground/55"
          >
            {HERO_CONTENT.line2}
          </motion.span>
          <motion.span
            variants={lineChild}
            className="block font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-foreground"
          >
            {HERO_CONTENT.line3}
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.45, ease: "easeOut" }}
          className="mx-auto mt-7 max-w-[620px] text-balance font-sans text-base leading-relaxed text-[#525252] sm:text-lg"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.45, ease: "easeOut" }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href={HERO_CONTENT.primaryCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[52px] items-center justify-center gap-3.5 rounded-full bg-green-accent py-2 pl-6 pr-2.5 font-display text-sm font-semibold text-black transition-all duration-200 hover:brightness-95 active:scale-[0.98] sm:text-base"
          >
            <span>{HERO_CONTENT.primaryCtaLabel}</span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors group-hover:bg-neutral-100">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </a>

          <Link
            href={HERO_CONTENT.secondaryCtaHref}
            className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-border bg-background px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted sm:text-base"
          >
            {HERO_CONTENT.secondaryCtaLabel}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.48, duration: 0.45, ease: "easeOut" }}
          className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs text-[#525252] sm:text-sm"
        >
          {HERO_CONTENT.trustItems.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-accent/20 text-green-accent-deep">
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
              <span>{item}</span>
            </span>
          ))}
        </motion.div>
      </div>

      <a
        href="#realisations"
        aria-label="Découvrir nos réalisations"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 rounded-full p-2 text-[#525252] transition-colors hover:text-foreground sm:inline-flex"
      >
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}