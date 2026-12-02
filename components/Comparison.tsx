"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { COMPARISON_CONTENT, type ComparisonColumn } from "@/content";

export function Comparison() {
  return (
    <section id="offre" className="relative bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            <span className="text-foreground/55">
              {COMPARISON_CONTENT.headingMuted}
            </span>{" "}
            <span className="font-serif italic font-normal text-foreground">
              {COMPARISON_CONTENT.headingHighlight}
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {COMPARISON_CONTENT.columns.map((col, idx) => (
            <Card key={col.id} column={col} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({
  column,
  index,
}: {
  column: ComparisonColumn;
  index: number;
}) {
  const isGood = Boolean(column.highlighted);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: "easeOut" }}
      className={`flex h-full flex-col rounded-3xl border p-7 sm:p-8 transition-colors ${
        isGood
          ? "border-green-accent bg-green-accent/[0.04]"
          : "border-border bg-card"
      }`}
    >
      {column.badge && (
        <div
          className={`mb-4 inline-flex self-start items-center rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide ${
            isGood
              ? "bg-green-accent text-black"
              : "border border-border bg-muted text-foreground/75"
          }`}
        >
          {column.badge}
        </div>
      )}

      <div className="mb-6 flex items-start gap-3.5">
        <div
          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
            isGood
              ? "bg-green-accent text-black"
              : "border border-border bg-muted text-foreground/60"
          }`}
        >
          {isGood ? (
            <Check className="h-4 w-4 stroke-[2.75]" />
          ) : (
            <X className="h-4 w-4 stroke-[2.25]" />
          )}
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {column.title}
          </h3>
          <p
            className={`mt-1 text-sm leading-snug ${
              isGood
                ? "*font-serif *italic text-[17px] text-green-accent-deep"
                : "text-[#525252]"
            }`}
          >
            {column.headline}
          </p>
        </div>
      </div>

      <ul className="flex-1 space-y-3.5 border-t border-border/80 pt-6">
        {column.items.map((item) => (
          <li
            key={item}
            className={`flex items-start gap-3 text-sm leading-relaxed sm:text-[15px] ${
              isGood ? "font-medium text-foreground" : "text-[#525252]"
            }`}
          >
            <span className="mt-1 shrink-0">
              {isGood ? (
                <Check className="h-4 w-4 text-green-accent-deep stroke-[2.5]" />
              ) : (
                <X className="h-4 w-4 text-foreground/40 stroke-[2]" />
              )}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {column.ctaLabel && column.ctaHref && (
        <a
          href={column.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`group mt-7 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 font-display text-sm font-semibold transition-all duration-200 ${
            isGood
              ? "bg-green-accent text-black hover:brightness-95 active:scale-[0.98]"
              : "border border-border bg-background text-foreground hover:bg-muted"
          }`}
        >
          <span>{column.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      )}

      <div className="mt-6 border-t border-border/80 pt-4 text-sm font-semibold text-foreground">
        {column.bottomRow}
      </div>
    </motion.div>
  );
}