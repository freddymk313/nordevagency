"use client";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { PRICING_CONTENT } from "@/content";

export default function Pricing() {
  return (
    <section id="tarifs" className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          mutedTitle={PRICING_CONTENT.headingMuted}
          highlightTitle={PRICING_CONTENT.headingHighlight}
          subtitle={PRICING_CONTENT.subtitle}
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4 lg:items-stretch">
          {PRICING_CONTENT.tiers.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className={`relative flex flex-col rounded-[2rem] border p-8 transition-all duration-300 ${
                t.highlighted
                  ? "border-green-accent bg-card shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] z-10"
                  : "border-border bg-card"
              }`}
            >
              {t.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-green-accent px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-black">
                  {t.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-foreground">
                  {t.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                    {t.price}
                  </span>
                  {t.period && (
                    <span className="text-[#5F5F5F] text-sm font-medium">
                      {t.period}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#5F5F5F]">
                  {t.description}
                </p>
              </div>

              <ul className="flex-1 space-y-3.5 border-t border-border/60 pt-6">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-accent/15">
                      <Check className="h-3 w-3 text-green-accent-deep stroke-[3px]" />
                    </div>
                    <span className="text-[#5F5F5F] leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 active:scale-[0.98] ${
                  t.highlighted
                    ? "bg-green-accent text-black hover:scale-[1.02]"
                    : "border border-border bg-transparent text-foreground hover:border-green-accent hover:text-green-accent-deep"
                }`}
              >
                {t.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Custom Quote & Payment Pills */}
        <div className="mt-14 rounded-[2rem] border border-border bg-card p-8 text-center">
          <p className="font-display text-lg sm:text-xl font-bold text-foreground">
            {PRICING_CONTENT.quoteText}
          </p>
          <div className="mt-5 flex justify-center">
            <a
              href={PRICING_CONTENT.quoteCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border bg-background px-7 py-3 text-sm font-bold text-foreground transition-colors hover:border-green-accent hover:text-green-accent-deep"
            >
              <span>{PRICING_CONTENT.quoteCtaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {PRICING_CONTENT.paymentPills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-medium text-[#5F5F5F]"
              >
                {pill}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs font-medium text-[#5F5F5F]">
            {PRICING_CONTENT.currencyNote}
          </p>
        </div>
      </div>
    </section>
  );
}