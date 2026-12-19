"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Code2,
  Smartphone,
  Search,
  Zap,
  RotateCcw,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  {
    icon: <Monitor className="h-6 w-6" />,
    title: "Sites web sur mesure",
    desc: "Un site clair, rapide et facile à trouver, qui inspire confiance et fait venir des clients.",
  },
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "Logiciels sur mesure",
    desc: "Devis, factures, commandes, stocks : un outil construit pour votre façon de travailler.",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Applications mobiles",
    desc: "Une application que vos équipes ou vos clients utilisent tous les jours, même avec une connexion lente.",
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: "Assistants IA",
    desc: "Un assistant qui répond à vos clients sur WhatsApp, classe les demandes et prépare vos documents.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Automatisation des tâches",
    desc: "Relances, rapports, mises à jour : ce qui se répète se fait tout seul.",
  },
  {
    icon: <RotateCcw className="h-6 w-6" />,
    title: "Refonte et évolutions",
    desc: "Votre site ou votre outil existe déjà ? Nous le reprenons, le corrigeons et le faisons évoluer.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Le numérique et l’IA,{" "}
              <span className="text-muted-foreground">
                au service de votre travail.
              </span>
            </>
          }
          subtitle="Nous commençons par comprendre comment vous travaillez. Ensuite, nous construisons ce qui vous fait gagner du temps."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.06, duration: 0.55 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 transition-all duration-300 hover:border-green-accent/40 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.05)]"
            >
              {/* Glow subtil au survol */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-green-accent/5 blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100"
              />

              <div className="relative">
                {/* Icône avec ton vert occasionnel */}
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-green-accent/10 text-green-accent transition-colors duration-300 group-hover:bg-green-accent group-hover:text-background">
                  {s.icon}
                </div>

                <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                  {s.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
