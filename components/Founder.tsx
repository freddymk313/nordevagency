"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { FOUNDER_CONTENT } from "@/content";

export default function Founder() {
  return (
    <section className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-md"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-border bg-muted">
              <Image
                src={FOUNDER_CONTENT.photo}
                alt={FOUNDER_CONTENT.photoAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 448px"
                loading="lazy"
                className="object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-left"
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight">
              <span className="text-muted-foreground">
                {FOUNDER_CONTENT.headingMuted}
              </span>
              <span className="text-foreground">
                {FOUNDER_CONTENT.headingHighlight}
              </span>
            </h2>

            <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-[#5F5F5F]">
              {FOUNDER_CONTENT.paragraph}
            </p>

            <div className="mt-8 border-t border-border pt-6">
              <div className="font-display text-lg font-bold text-foreground">
                {FOUNDER_CONTENT.name}
              </div>
              <div className="mt-1 text-sm font-medium text-[#5F5F5F]">
                {FOUNDER_CONTENT.role}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
