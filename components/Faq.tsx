"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { FAQ_CONTENT } from "@/content";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight">
              <span className="text-muted-foreground">
                {FAQ_CONTENT.headingMuted}
              </span>
              <span className="text-foreground">
                {FAQ_CONTENT.headingHighlight}
              </span>
            </h2>

            <p className="mt-5 font-sans text-base sm:text-lg leading-relaxed text-[#5F5F5F]">
              {FAQ_CONTENT.subtitle}
            </p>

            <div className="mt-8">
              <a
                href={FAQ_CONTENT.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border bg-background px-7 py-3 text-sm font-bold text-foreground transition-colors hover:border-green-accent hover:text-green-accent-deep"
              >
                <span>{FAQ_CONTENT.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {FAQ_CONTENT.items.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={item.question}
                  className="rounded-[2rem] border border-border bg-card overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full min-h-[60px] items-center justify-between gap-4 px-6 sm:px-8 py-5 text-left"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-foreground">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5F5F5F] transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-foreground" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border/50 px-6 sm:px-8 py-5 text-sm sm:text-base leading-relaxed text-[#5F5F5F]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
