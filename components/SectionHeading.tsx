"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title?: ReactNode;
  mutedTitle?: string;
  highlightTitle?: string;
  subtitle?: ReactNode;
  align?: "center" | "left";
}

export default function SectionHeading({
  eyebrow,
  title,
  mutedTitle,
  highlightTitle,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      {eyebrow && (
        <div className="mb-6 inline-flex items-center rounded-full border border-border bg-muted/50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-green-accent-deep">
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight text-foreground mb-6">
        {mutedTitle !== undefined && highlightTitle !== undefined ? (
          <>
            <span className="text-muted-foreground">{mutedTitle}</span>
            <span className="text-foreground">{highlightTitle}</span>
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p
          className={`font-sans text-[#5F5F5F] text-base sm:text-lg leading-relaxed max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}