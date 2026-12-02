"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { PROBLEM_CONTENT } from "@/content";

export default function TheProblem() {
  return (
    <section className="relative border-t border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          mutedTitle={PROBLEM_CONTENT.headingMuted}
          highlightTitle={PROBLEM_CONTENT.headingHighlight}
          subtitle={
            <>
              {PROBLEM_CONTENT.paragraphBefore}
              <strong className="font-semibold text-foreground">
                {PROBLEM_CONTENT.paragraphBold}
              </strong>
            </>
          }
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEM_CONTENT.cards.map((card, i) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.06, duration: 0.45, ease: "easeOut" }}
              className="flex flex-col rounded-3xl border border-border bg-card p-7 transition-colors hover:border-green-accent/70 sm:p-8"
            >
              <span className="font-display text-xs font-bold tracking-[0.18em] text-green-accent-deep">
                {card.number}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}