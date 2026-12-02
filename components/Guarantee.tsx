"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GUARANTEE_CONTENT } from "@/content";

export default function Guarantee() {
  return (
    <section className="relative bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="rounded-3xl bg-[#0A0A0A] px-6 py-16 text-center text-white sm:px-10 sm:py-20 lg:px-14"
        >
          <h2 className="mx-auto max-w-4xl font-display italic text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl">
            <span className="text-white/60">
              {GUARANTEE_CONTENT.headingMuted}
            </span>{" "}
            <span className="font-serif italic font-normal text-white">
              {GUARANTEE_CONTENT.headingHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[680px] text-balance font-sans text-base leading-relaxed text-[#CFCFCF] sm:text-lg">
            {GUARANTEE_CONTENT.text}
          </p>

          <div className="mt-9 flex justify-center">
            <a
              href={GUARANTEE_CONTENT.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[52px] items-center justify-center gap-3.5 rounded-full bg-green-accent py-2 pl-6 pr-2.5 font-display text-sm font-semibold text-black transition-all duration-200 hover:brightness-95 active:scale-[0.98] sm:text-base"
            >
              <span>{GUARANTEE_CONTENT.ctaLabel}</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors group-hover:bg-neutral-100">
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </a>
          </div>

          <p className="mt-6 text-xs text-[#A3A3A3] sm:text-sm">
            {GUARANTEE_CONTENT.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}