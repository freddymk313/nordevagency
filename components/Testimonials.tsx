"use client";
import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { PILOT_PROGRAM_CONTENT, testimonials } from "@/content";

export default function Testimonials() {
  if (testimonials.length > 0) {
    return (
      <section
        id="temoignages"
        className="relative py-24 sm:py-32 bg-background"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            mutedTitle="Ils utilisent nos solutions "
            highlightTitle="chaque jour."
          />

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
                className="relative flex flex-col rounded-[2rem] border border-border bg-card p-8"
              >
                <Quote className="h-8 w-8 text-green-accent/30" />
                <p className="mt-5 flex-1 font-sans text-base leading-relaxed text-foreground">
                  «&nbsp;{t.text}&nbsp;»
                </p>
                <div className="mt-8 flex items-center gap-4 border-t border-border/60 pt-6">
                  {t.photo && (
                    <Image
                      src={t.photo}
                      alt={t.name}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="h-11 w-11 rounded-full object-cover border border-border"
                    />
                  )}
                  <div>
                    <div className="font-display text-base font-bold text-foreground">
                      {t.name}
                    </div>
                    <div className="text-xs font-medium text-[#5F5F5F]">
                      {t.company} · {t.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="programme-pilote"
      className="relative py-24 sm:py-32 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          mutedTitle={PILOT_PROGRAM_CONTENT.headingMuted}
          highlightTitle={PILOT_PROGRAM_CONTENT.headingHighlight}
          subtitle={PILOT_PROGRAM_CONTENT.text}
        />

        <div className="mt-10 flex justify-center">
          <a
            href={PILOT_PROGRAM_CONTENT.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group font-display inline-flex min-h-[52px] items-center gap-4 justify-center rounded-full bg-green-accent pl-7 py-2.5 pr-3 text-sm sm:text-base font-bold text-black transition-transform hover:scale-105 active:scale-95"
          >
            <span>{PILOT_PROGRAM_CONTENT.ctaLabel}</span>
            <span className="bg-background w-10 h-10 rounded-full flex items-center justify-center text-black group-hover:bg-gray-100 transition-colors shrink-0">
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </a>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PILOT_PROGRAM_CONTENT.slots.map((slot, i) => (
            <motion.div
              key={slot.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="flex min-h-[180px] flex-col items-center justify-center gap-4 rounded-[2rem] border-[1.5px] border-dashed border-border bg-card p-8 text-center"
            >
              <span className="font-display text-xl font-bold text-foreground">
                {slot.label}
              </span>
              <span className="inline-flex items-center rounded-full border border-green-accent/40 bg-green-accent/10 px-4 py-1 text-xs font-semibold text-green-accent-deep">
                {slot.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}