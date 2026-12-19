"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FAQ_CONTENT } from "@/content";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isExternalCta =
    FAQ_CONTENT.ctaHref.startsWith("http://") ||
    FAQ_CONTENT.ctaHref.startsWith("https://");

  return (
    <section
      id="faq"
      className="relative border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl">
              <span className="text-foreground">
                {FAQ_CONTENT.headingMuted}
              </span>{" "}
              <span className="font-semibold text-foreground/50">
                {FAQ_CONTENT.headingHighlight}
              </span>
            </h2>

            {FAQ_CONTENT.subtitle && (
              <p className="mt-4 font-sans text-base font-normal leading-relaxed text-foreground/55 sm:text-lg">
                {FAQ_CONTENT.subtitle}
              </p>
            )}

            <div className="mt-8">
              {isExternalCta ? (
                <a
                  href={FAQ_CONTENT.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-border bg-background px-6 py-3 font-display text-sm font-semibold text-foreground transition-colors hover:border-green-accent-deep hover:text-green-accent-deep"
                >
                  <span>{FAQ_CONTENT.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              ) : (
                <Link
                  href={FAQ_CONTENT.ctaHref}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-border bg-background px-6 py-3 font-display text-sm font-semibold text-foreground transition-colors hover:border-green-accent-deep hover:text-green-accent-deep"
                >
                  <span>{FAQ_CONTENT.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              )}
            </div>
          </div>

          <div className="space-y-3.5 lg:col-span-7">
            {FAQ_CONTENT.items.map((item, i) => {
              const isOpen = openIndex === i;

              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-3xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-green-accent/70 bg-card"
                      : "border-border bg-card hover:border-border"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7"
                  >
                    <span className="font-display text-base font-semibold text-foreground sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-green-accent-deep"
                          : "text-ink"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border/80 px-6 py-5 text-sm leading-relaxed text-ink sm:px-7 sm:text-base">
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