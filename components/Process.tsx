"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { PROCESS_CONTENT } from "@/content";

export default function Process() {
  return (
    <section
      id="processus"
      className="relative border-y border-border bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          mutedTitle={PROCESS_CONTENT.headingMuted}
          highlightTitle={PROCESS_CONTENT.headingHighlight}
        />

        <div className="relative mt-20">
          {/* connecting line desktop */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-green-accent/40 to-transparent lg:block" />

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS_CONTENT.steps.map((s, i) => (
              <motion.div
                key={s.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.55 }}
                className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-green-accent/40 bg-background font-display text-lg font-bold text-green-accent-deep">
                  {s.number}
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5F5F5F] flex-1">
                  {s.description}
                </p>
                <span className="mt-4 inline-flex items-center rounded-full border border-border bg-muted/60 px-3.5 py-1 text-xs font-medium text-[#5F5F5F]">
                  {s.pill}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <a
            href={PROCESS_CONTENT.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group font-display inline-flex min-h-[52px] items-center gap-4 justify-center rounded-full bg-green-accent pl-7 py-2.5 pr-3 text-sm sm:text-base font-bold text-black transition-transform hover:scale-105 active:scale-95"
          >
            <span>{PROCESS_CONTENT.ctaLabel}</span>
            <span className="bg-background w-10 h-10 rounded-full flex items-center justify-center text-black group-hover:bg-gray-100 transition-colors shrink-0">
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}