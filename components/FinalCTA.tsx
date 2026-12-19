"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA_CONTENT } from "@/content";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border bg-background py-24 sm:py-32"
    >
      {/* Grille subtile identique au Hero */}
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

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-[11px] font-bold *uppercase *tracking-[0.3em] text-green-accent">
          {/* <Zap className="h-3.5 w-3.5 fill-green-accent" /> */}
          Diagnostic gratuit · 30 minutes
        </div>

        <h2 className="mt-8 font-display text-balance text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Parlons de{" "}
          <span className="text-muted-foreground">votre entreprise.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-[680px] text-balance font-sans text-base leading-relaxed text-ink sm:text-lg">
          Racontez-nous comment votre entreprise travaille. Vous repartez avec
          une proposition écrite sous 72 h, sans avoir payé quoi que ce soit.
        </p>

        <div className="mt-12 flex justify-center">
          <Link href="#contact">
            <button className="animate-pulse-glow-green font-display flex items-center gap-4 justify-center rounded-full bg-green-accent pl-8 py-2.5 pr-3.5 text-base font-bold text-black transition-transform hover:scale-105 active:scale-95 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
              <span className="">Demander mon diagnostic gratuit</span>
              <span className="bg-white w-12 h-12 rounded-full flex items-center justify-center text-black">
                <svg
                  className="w-6 h-6"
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
        </div>

        {FINAL_CTA_CONTENT.note && (
          <p className="mt-7 text-xs font-medium text-ink sm:text-sm">
            {FINAL_CTA_CONTENT.note}
          </p>
        )}
      </motion.div>
    </section>
  );
}
