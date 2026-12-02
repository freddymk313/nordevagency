"use client";

import { motion } from "framer-motion";
import {
  Search,
  Settings,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  TrendingUp,
  Layers,
} from "lucide-react";
import { SERVICES_CONTENT } from "@/content";

const icons = [
  <Search key="01" className="h-5 w-5" />,
  <Settings key="02" className="h-5 w-5" />,
  <CheckCircle2 key="03" className="h-5 w-5" />,
  <GraduationCap key="04" className="h-5 w-5" />,
  <MessageCircle key="05" className="h-5 w-5" />,
  <TrendingUp key="06" className="h-5 w-5" />,
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            <span className="text-foreground/55">
              {SERVICES_CONTENT.headingMuted}
            </span>{" "}
            <span className="font-serif italic font-normal text-foreground">
              {SERVICES_CONTENT.headingHighlight}
            </span>
          </h2>

          {SERVICES_CONTENT.subtitle && (
            <p className="mx-auto mt-5 max-w-2xl text-balance font-sans text-base leading-relaxed text-[#525252] sm:text-lg">
              {SERVICES_CONTENT.subtitle}
            </p>
          )}
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_CONTENT.items.map((s, i) => (
            <motion.div
              key={s.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: i * 0.06,
                duration: 0.45,
                ease: "easeOut",
              }}
              className="group flex flex-col rounded-3xl border border-border bg-card p-7 transition-colors duration-200 hover:border-green-accent/70 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-green-accent/15 text-green-accent-deep transition-colors duration-200 group-hover:bg-green-accent group-hover:text-black">
                  {icons[i] ?? <Layers className="h-5 w-5" />}
                </div>
                <span className="font-serif italic text-xl font-normal text-[#525252]">
                  {s.number}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {s.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}