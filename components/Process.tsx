"use client";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    n: "01",
    title: "Diagnostic gratuit",
    desc: "Un appel de 30 minutes. Vous nous racontez comment votre entreprise travaille et ce qui vous fait perdre du temps. Vous ne payez rien.",
  },
  {
    n: "02",
    title: "Proposition écrite",
    desc: "Sous 72 h, vous recevez un plan clair : ce que nous construisons, en combien de temps, à quel prix.",
  },
  {
    n: "03",
    title: "Création et tests",
    desc: "Nous construisons votre solution, nous la testons avec vous et nous corrigeons avant la mise en service.",
  },
  {
    n: "04",
    title: "Mise en service et suivi",
    desc: "Votre outil est en ligne et nous restons joignables sur WhatsApp pour la suite.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative border-y border-border bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Comment ça marche"
          title={
            <>
              Quatre étapes,{" "}
              <span className="text-muted-foreground">
                sans mauvaise surprise.
              </span>
            </>
          }
          subtitle="Un parcours clair, du premier échange à la mise en service."
        />

        <div className="relative mt-20">
          {/* connecting line desktop */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-green-accent/40 to-transparent lg:block" />

          <div className="grid gap-12 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-green-accent/40 bg-background font-display text-lg font-bold text-green-accent">
                  {s.n}
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
