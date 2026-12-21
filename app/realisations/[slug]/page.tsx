import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Quote, X } from "lucide-react";
import { projects, hasCaseStudy } from "@/data/projects";
import BeforeAfter from "@/components/case-study/BeforeAfter";
import FadeUp from "@/components/case-study/FadeUp";

export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.filter(hasCaseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug && hasCaseStudy(p));
  if (!project) return {};

  return {
    title: `${project.title} · Réalisations · Nordev Agency`,
    description: project.tagline ?? `Étude de cas : ${project.title}`,
    openGraph: {
      images: [project.image],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudies = projects.filter(hasCaseStudy);
  const currentIdx = caseStudies.findIndex((p) => p.slug === slug);

  if (currentIdx === -1) {
    notFound();
  }

  const project = caseStudies[currentIdx];
  const whatsappUrl = `https://wa.me/243991040032?text=${encodeURIComponent(
    `Bonjour Nordev, j’ai vu votre réalisation ${project.title} et j’ai un projet similaire. Pouvons-nous en parler ?`,
  )}`;

  const hasMeta =
    Boolean(project.client) ||
    Boolean(project.year) ||
    Boolean(project.duration) ||
    Boolean(project.services?.length) ||
    Boolean(project.technologies.length);

  const hasBeforeAfterImages = Boolean(
    project.before?.image && project.after?.image,
  );
  const hasComparison = Boolean(project.comparison?.length);
  const hasResults = Boolean(project.results?.length);
  const hasTestimonial = Boolean(project.testimonial);

  const prevProject =
    caseStudies.length > 1
      ? caseStudies[(currentIdx - 1 + caseStudies.length) % caseStudies.length]
      : null;
  const nextProject =
    caseStudies.length > 1
      ? caseStudies[(currentIdx + 1) % caseStudies.length]
      : null;

  return (
    <main className="bg-background text-foreground">
      {/* a) Back link & b) Header */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <FadeUp>
            <Link
              href="/#realisations"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-green-accent"
            >
              <span>← Toutes les réalisations</span>
            </Link>

            <div className="mt-10">
              {project.projectType && (
                <div className="mb-6 inline-flex items-center rounded-full border border-border bg-muted/50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-green-accent">
                  {project.projectType}
                </div>
              )}

              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>

              {project.tagline && (
                <p className="mt-6 max-w-3xl font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {project.tagline}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group font-display inline-flex items-center justify-center gap-4 rounded-full bg-green-accent py-2.5 pl-6 pr-3.5 text-sm font-bold text-black transition-transform hover:scale-105 active:scale-95"
                  >
                    <span>Visiter le site</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-colors group-hover:bg-gray-100">
                      <ExternalLink className="h-4 w-4" />
                    </span>
                  </a>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-border bg-transparent px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-green-accent hover:text-green-accent"
                >
                  Demander un projet similaire
                </a>
              </div>
            </div>

            {hasMeta && (
              <div className="mt-12 grid gap-6 rounded-[2rem] border border-border bg-card p-8 sm:grid-cols-2 lg:grid-cols-3">
                {project.client && (
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Client
                    </div>
                    <div className="mt-2 font-display text-base font-semibold text-foreground">
                      {project.client}
                    </div>
                  </div>
                )}

                {project.year && (
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Année
                    </div>
                    <div className="mt-2 font-display text-base font-semibold text-foreground">
                      {project.year}
                    </div>
                  </div>
                )}

                {project.duration && (
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Durée
                    </div>
                    <div className="mt-2 font-display text-base font-semibold text-foreground">
                      {project.duration}
                    </div>
                  </div>
                )}

                {project.services && project.services.length > 0 && (
                  <div className="sm:col-span-2 lg:col-span-3">
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Ce que nous avons fait
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.services.map((service) => (
                        <span
                          key={service}
                          className="rounded-full border border-border bg-background px-3.5 py-1 text-xs font-medium text-foreground"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.technologies.length > 0 && (
                  <div className="sm:col-span-2 lg:col-span-3">
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Technologies
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-background px-3.5 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </FadeUp>

          {/* c) Cover image */}
          {project.image && (
            <FadeUp delay={0.1} className="mt-12">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-border bg-muted">
                <Image
                  src={project.image}
                  alt={project.alt || project.title}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-top"
                />
              </div>
            </FadeUp>
          )}
        </div>
      </section>

      {/* d) Contexte / Problème / Solution */}
      {(project.context || project.problem?.length || project.solution) && (
        <section className="border-t border-border py-24 sm:py-32">
          <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6">
            {project.context && (
              <FadeUp className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Le contexte
                  </h2>
                </div>
                <div className="lg:col-span-8">
                  <p className="font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {project.context}
                  </p>
                </div>
              </FadeUp>
            )}

            {project.problem && project.problem.length > 0 && (
              <FadeUp className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Le problème
                  </h2>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                  {project.problem.map((item, idx) => (
                    <div
                      key={item}
                      className="rounded-[2rem] border border-border bg-card p-8"
                    >
                      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-green-accent/10 font-display text-sm font-bold text-green-accent">
                        {String(idx + 1).padStart(2, "0")}
                      </div>
                      <p className="font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeUp>
            )}

            {project.solution && (
              <FadeUp className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    La solution
                  </h2>
                </div>
                <div className="lg:col-span-8">
                  <div className="relative overflow-hidden rounded-[2rem] border border-green-accent/20 bg-card p-8">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 bg-green-accent/10 blur-[80px]" />
                    <p className="relative z-10 font-sans text-base leading-relaxed text-foreground sm:text-lg">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </FadeUp>
            )}
          </div>
        </section>
      )}

      {/* e) Ce que nous avons construit */}
      {project.features && project.features.length > 0 && (
        <section className="border-t border-border py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <FadeUp>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Ce que nous avons construit
              </h2>
            </FadeUp>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f, i) => (
                <FadeUp key={f.title} delay={i * 0.06}>
                  <div className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card">
                    {f.image && (
                      <div className="relative aspect-[16/10] w-full border-b border-border bg-muted">
                        <Image
                          src={f.image}
                          alt={f.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover object-top"
                        />
                      </div>
                    )}
                    <div className="p-8">
                      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-green-accent/10 text-green-accent">
                        <Check className="h-5 w-5 stroke-[2.5px]" />
                      </div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                        {f.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {f.text}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* f) Avant / Après */}
      {(hasBeforeAfterImages || hasComparison) && (
        <section className="border-t border-border py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <FadeUp>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Avant / Après
              </h2>
            </FadeUp>

            {hasBeforeAfterImages && (
              <FadeUp delay={0.08} className="mt-12">
                <BeforeAfter
                  before={{
                    src: project.before!.image!,
                    alt: project.before!.caption || `${project.title} — Avant`,
                  }}
                  after={{
                    src: project.after!.image!,
                    alt: project.after!.caption || `${project.title} — Après`,
                  }}
                />
                {(project.before?.caption || project.after?.caption) && (
                  <div className="mt-4 grid gap-4 text-sm text-muted-foreground sm:grid-cols-2">
                    <p>{project.before?.caption}</p>
                    <p className="sm:text-right">{project.after?.caption}</p>
                  </div>
                )}
              </FadeUp>
            )}

            {hasComparison && (
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                <FadeUp className="rounded-[2rem] border border-destructive/10 bg-card/50 p-8">
                  <div className="mb-8 flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/20 text-destructive">
                      <X className="h-6 w-6 stroke-[3px]" />
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      Avant
                    </h3>
                  </div>
                  <ul className="space-y-5">
                    {project.comparison!.map((row) => (
                      <li
                        key={row.label}
                        className="flex items-start gap-3 border-b border-border/40 pb-4 text-muted-foreground last:border-b-0 last:pb-0"
                      >
                        <X className="mt-1 h-5 w-5 shrink-0 text-destructive/50" />
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                            {row.label}
                          </div>
                          <div className="mt-1 font-sans text-base leading-relaxed">
                            {row.before}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </FadeUp>

                <FadeUp
                  delay={0.08}
                  className="relative overflow-hidden rounded-[2rem] border border-green-accent/20 bg-card p-8"
                >
                  <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 bg-green-accent/10 blur-[80px]" />
                  <div className="relative z-10 mb-8 flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-accent text-black">
                      <Check className="h-6 w-6 stroke-[3px]" />
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      Après
                    </h3>
                  </div>
                  <ul className="relative z-10 space-y-5">
                    {project.comparison!.map((row) => (
                      <li
                        key={row.label}
                        className="flex items-start gap-3 border-b border-border/40 pb-4 text-foreground last:border-b-0 last:pb-0"
                      >
                        <Check className="mt-1 h-5 w-5 shrink-0 text-green-accent" />
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                            {row.label}
                          </div>
                          <div className="mt-1 font-sans text-base leading-relaxed">
                            {row.after}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </FadeUp>
              </div>
            )}
          </div>
        </section>
      )}

      {/* g) Ce qui a changé */}
      {(hasResults || hasTestimonial) && (
        <section className="border-t border-border py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <FadeUp>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Ce qui a changé
              </h2>
            </FadeUp>

            {hasResults && (
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {project.results!.map((res, i) => (
                  <FadeUp key={res.label} delay={i * 0.06}>
                    <div className="rounded-[2rem] border border-border bg-card p-8">
                      {res.value && (
                        <div className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                          {res.value}
                        </div>
                      )}
                      <div className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                        {res.label}
                      </div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            )}

            {hasTestimonial && (
              <FadeUp delay={0.1} className="mt-10">
                <blockquote className="rounded-[2rem] border border-border bg-card p-8 sm:p-10">
                  <Quote className="h-8 w-8 text-green-accent/30" />
                  <p className="mt-5 font-sans text-lg leading-relaxed text-foreground italic sm:text-xl">
                    « {project.testimonial!.quote} »
                  </p>
                  <footer className="mt-6 border-t border-border/50 pt-6">
                    <div className="font-display text-base font-bold text-foreground">
                      {project.testimonial!.author}
                    </div>
                    {project.testimonial!.role && (
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {project.testimonial!.role}
                      </div>
                    )}
                  </footer>
                </blockquote>
              </FadeUp>
            )}
          </div>
        </section>
      )}

      {/* h) En images */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="border-t border-border py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <FadeUp>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                En images
              </h2>
            </FadeUp>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {project.gallery.map((item, i) => (
                <FadeUp key={item.src + i} delay={i * 0.06}>
                  <figure className="overflow-hidden rounded-[2rem] border border-border bg-card">
                    <div className="relative aspect-[16/10] w-full bg-muted">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top"
                      />
                    </div>
                    {item.caption && (
                      <figcaption className="border-t border-border px-6 py-4 text-sm text-muted-foreground">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* i) Final CTA */}
      <section className="relative overflow-hidden border-t border-border bg-background py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-border-hero) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border-hero) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 76%)",
          }}
        />

        <FadeUp className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-[11px] font-bold text-green-accent">
            Diagnostic gratuit · 30 minutes
          </div>

          <h2 className="mt-8 font-display text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Un projet comme celui-ci ?{" "}
            <span className="text-muted-foreground">Parlons-en.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-[680px] text-balance font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
            Racontez-nous comment votre entreprise travaille. Vous repartez avec
            une proposition écrite sous 72 h, sans avoir payé quoi que ce soit.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-pulse-glow-green font-display flex items-center justify-center gap-4 rounded-full bg-green-accent py-2.5 pl-8 pr-3.5 text-base font-bold text-black shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 active:scale-95"
            >
              <span>Demander mon diagnostic gratuit</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
                <ArrowRight className="h-5 w-5" />
              </span>
            </a>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-border bg-transparent px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:border-green-accent hover:text-green-accent"
              >
                <span>Visiter le site</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </FadeUp>
      </section>

      {/* j) Previous / Next navigation */}
      {prevProject && nextProject && (
        <section className="border-t border-border py-12">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6">
            <Link
              href={`/realisations/${prevProject.slug}`}
              className="group flex items-center justify-between gap-4 rounded-[2rem] border border-border bg-card p-6 transition-colors hover:border-green-accent/50"
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Projet précédent
                </div>
                <div className="mt-1 font-display text-lg font-bold text-foreground group-hover:text-green-accent">
                  {prevProject.title}
                </div>
              </div>
              <ArrowLeft className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1 group-hover:text-green-accent" />
            </Link>

            <Link
              href={`/realisations/${nextProject.slug}`}
              className="group flex items-center justify-between gap-4 rounded-[2rem] border border-border bg-card p-6 text-right transition-colors hover:border-green-accent/50"
            >
              <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-green-accent" />
              <div className="ml-auto">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Projet suivant
                </div>
                <div className="mt-1 font-display text-lg font-bold text-foreground group-hover:text-green-accent">
                  {nextProject.title}
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
