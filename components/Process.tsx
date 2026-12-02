"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROCESS_CONTENT } from "@/content";

export default function Process() {
  return (
    <section
      id="processus"
      className="relative border-y border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            <span className="text-foreground/55">
              {PROCESS_CONTENT.headingMuted}
            </span>{" "}
            <span className="font-serif italic font-normal text-foreground">
              {PROCESS_CONTENT.headingHighlight}
            </span>
          </h2>
        </div>

        <div className="relative mt-16">
          {/* Ligne de liaison horizontale sur desktop avec le même vert */}
          <div
            aria-hidden="true"
            className="absolute left-6 right-6 top-6 hidden h-px bg-gradient-to-r from-green-accent/20 via-green-accent to-green-accent/20 lg:block"
          />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS_CONTENT.steps.map((s, i) => (
              <motion.div
                key={s.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.45,
                  ease: "easeOut",
                }}
                className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-green-accent bg-background font-serif italic text-xl font-normal text-green-accent-deep">
                  {s.number}
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {s.title}
                </h3>

                <p className="mt-2.5 max-w-xs flex-1 text-sm leading-relaxed text-[#525252]">
                  {s.description}
                </p>

                <span className="mt-4 inline-flex items-center rounded-full border border-border bg-muted/60 px-3.5 py-1 text-xs font-medium text-[#525252]">
                  {s.pill}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href={PROCESS_CONTENT.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[52px] items-center justify-center gap-3.5 rounded-full bg-green-accent py-2 pl-6 pr-2.5 font-display text-sm font-semibold text-black transition-all duration-200 hover:brightness-95 active:scale-[0.98] sm:text-base"
          >
            <span>{PROCESS_CONTENT.ctaLabel}</span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors group-hover:bg-neutral-100">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}