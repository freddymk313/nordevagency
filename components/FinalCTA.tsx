"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA_CONTENT } from "@/content";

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
        <h2 className="font-display text-balance text-3xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[58px]">
          <span className="text-foreground/55">
            {FINAL_CTA_CONTENT.headingMuted}
          </span>{" "}
          <span className="font-serif italic font-normal text-foreground">
            {FINAL_CTA_CONTENT.headingHighlight}
          </span>
        </h2>

        <div className="mt-9 flex justify-center">
          <a
            href={FINAL_CTA_CONTENT.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[52px] items-center justify-center gap-3.5 rounded-full bg-green-accent py-2 pl-6 pr-2.5 font-display text-sm font-semibold text-black transition-all duration-200 hover:brightness-95 active:scale-[0.98] sm:text-base"
          >
            <span>{FINAL_CTA_CONTENT.ctaLabel}</span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors group-hover:bg-neutral-100">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>

        {FINAL_CTA_CONTENT.note && (
          <p className="mt-7 text-xs font-medium text-[#525252] sm:text-sm">
            {FINAL_CTA_CONTENT.note}
          </p>
        )}
      </motion.div>
    </section>
  );
}