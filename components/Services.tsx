"use client";

import { motion } from "framer-motion";
import {
  Search,
  Settings,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { SERVICES_CONTENT } from "@/content";

const icons = [
  <Search key="01" className="h-6 w-6" />,
  <Settings key="02" className="h-6 w-6" />,
  <CheckCircle2 key="03" className="h-6 w-6" />,
  <GraduationCap key="04" className="h-6 w-6" />,
  <MessageCircle key="05" className="h-6 w-6" />,
  <TrendingUp key="06" className="h-6 w-6" />,
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          mutedTitle={SERVICES_CONTENT.headingMuted}
          highlightTitle={SERVICES_CONTENT.headingHighlight}
          subtitle={SERVICES_CONTENT.subtitle}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_CONTENT.items.map((s, i) => (
            <motion.div
              key={s.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.06, duration: 0.55 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 transition-all duration-300 hover:border-green-accent/40 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.05)]"
            >
              <div className="relative">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-green-accent/10 text-green-accent-deep transition-colors duration-300 group-hover:bg-green-accent group-hover:text-black">
                  {icons[i]}
                </div>

                <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                  {s.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#5F5F5F]">
                  {s.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}