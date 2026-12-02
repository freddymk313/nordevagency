"use client";

import { motion } from "framer-motion";
import { PROBLEM_CONTENT } from "@/content";

export default function TheProblem() {
  return (
    <section className="relative border-t border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Titre aligné avec Hero, Portfolio et Comparison */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            <span className="text-foreground/55">
              {PROBLEM_CONTENT.headingMuted}
            </span>{" "}
            <span className="font-serif italic font-normal text-foreground">
              {PROBLEM_CONTENT.headingHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-balance font-sans text-base leading-relaxed text-[#525252] sm:text-lg">
            {PROBLEM_CONTENT.paragraphBefore}
            <strong className="font-semibold text-foreground">
              {PROBLEM_CONTENT.paragraphBold}
            </strong>
          </p>
        </div>

        {/* Bloc structuré avec séparateurs fins plutôt que des cartes isolées */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-border bg-card">
          <div className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {PROBLEM_CONTENT.cards.map((card, i) => (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  delay: i * 0.06,
                  duration: 0.45,
                  ease: "easeOut",
                }}
                className={`flex flex-col p-7 sm:p-8 ${
                  i >= 2 ? "sm:border-t sm:border-border lg:border-t-0" : ""
                }`}
              >
                <span className="font-serif italic text-2xl font-normal text-green-accent-deep">
                  {card.number}
                </span>

                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}