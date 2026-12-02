"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GUARANTEE_CONTENT } from "@/content";

export default function Guarantee() {
  return (
    <section className="relative py-12 sm:py-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] bg-[#0A0A0A] text-white px-6 py-20 md:px-12 text-center"
        >
          <h2 className="mx-auto max-w-4xl font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight">
            <span className="text-white/60">
              {GUARANTEE_CONTENT.headingMuted}
            </span>
            <span className="text-white">
              {GUARANTEE_CONTENT.headingHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[720px] font-sans text-base sm:text-lg leading-relaxed text-[#CFCFCF]">
            {GUARANTEE_CONTENT.text}
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href={GUARANTEE_CONTENT.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group font-display inline-flex min-h-[52px] items-center gap-4 justify-center rounded-full bg-green-accent pl-7 py-2.5 pr-3 text-sm sm:text-base font-bold text-black transition-transform hover:scale-105 active:scale-95"
            >
              <span>{GUARANTEE_CONTENT.ctaLabel}</span>
              <span className="bg-white w-10 h-10 rounded-full flex items-center justify-center text-black group-hover:bg-gray-100 transition-colors shrink-0">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-[#A3A3A3]">
            {GUARANTEE_CONTENT.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
