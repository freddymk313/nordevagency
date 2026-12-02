"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA_CONTENT } from "@/content";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-36 bg-muted"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6"
      >
        <h2 className="font-display text-balance text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
          <span className="text-muted-foreground">
            {FINAL_CTA_CONTENT.headingMuted}
          </span>
          <span className="text-foreground">
            {FINAL_CTA_CONTENT.headingHighlight}
          </span>
        </h2>

        <div className="mt-10 flex justify-center">
          <a
            href={FINAL_CTA_CONTENT.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group animate-pulse-glow-green font-display flex min-h-[56px] items-center gap-4 justify-center rounded-full bg-green-accent pl-8 py-2.5 pr-3.5 text-sm sm:text-base font-bold text-black transition-transform hover:scale-105 active:scale-95 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]"
          >
            <span>{FINAL_CTA_CONTENT.ctaLabel}</span>
            <span className="bg-white w-11 h-11 rounded-full flex items-center justify-center text-black group-hover:bg-gray-100 transition-colors shrink-0">
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </a>
        </div>

        <p className="mt-8 text-xs sm:text-sm font-medium text-[#5F5F5F]">
          {FINAL_CTA_CONTENT.note}
        </p>
      </motion.div>
    </section>
  );
}