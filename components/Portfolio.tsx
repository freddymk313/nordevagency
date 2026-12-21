"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { projects, hasCaseStudy, type Project } from "@/data/projects";

export default function Portfolio() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = () => {
    const el = trackRef.current;
    if (!el) return;

    const firstSlide = el.querySelector<HTMLElement>("[data-slide]");
    if (!firstSlide) return;

    const gap = 24;
    const step = firstSlide.offsetWidth + gap;
    const idx = Math.min(
      projects.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step)),
    );
    setActiveIndex(idx);
  };

  useEffect(() => {
    updateActiveIndex();
    window.addEventListener("resize", updateActiveIndex, { passive: true });
    return () => window.removeEventListener("resize", updateActiveIndex);
  }, [projects.length]);

  const scrollBySlide = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;

    const nextIdx = (activeIndex + dir + projects.length) % projects.length;
    const slides = el.querySelectorAll<HTMLElement>("[data-slide]");
    const target = slides[nextIdx];

    if (target) {
      el.scrollTo({
        left: target.offsetLeft - el.offsetLeft,
        behavior: "smooth",
      });
    } else {
      el.scrollBy({
        left: dir * Math.max(320, el.clientWidth * 0.75),
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Réalisations"
          title={
            <>
              Des projets en ligne,{" "}
              <span className="text-muted-foreground">que vous pouvez visiter.</span>
            </>
          }
          subtitle="Faites glisser pour parcourir. Cliquez pour voir le site en ligne."
        />

        {/* Rail horizontal scrollable */}
        <div
          ref={trackRef}
          onScroll={updateActiveIndex}
          className="mx-2 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 md:mx-4 lg:-mx-8 lg:px-8"
        >
          {projects.map((project) => (
            <PortfolioCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Navigation synchronisée avec le rail */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollBySlide(-1)}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-green-accent hover:text-green-accent"
          >
            <ArrowLeft className="h-4 w-4" /> Précédent
          </button>
          <span className="min-w-[64px] text-center font-display text-sm tabular-nums text-muted-foreground">
            <span className="font-semibold text-foreground">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>{" "}
            / {String(projects.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => scrollBySlide(1)}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-green-accent hover:text-green-accent"
          >
            Suivant <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function PortfolioCard({ project }: { project: Project }) {
  const caseStudy = hasCaseStudy(project);

  return (
    <article
      data-slide
      className="group flex w-[86vw] max-w-[540px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-green-accent/70 sm:w-[62vw] lg:w-[45vw]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
        {project.image && (
          <img
            src={project.image}
            alt={project.alt || project.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          {project.category && (
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-green-accent">
              {project.category}
            </div>
          )}
          <h3 className="mt-0.5 truncate font-display text-base font-semibold text-foreground sm:text-lg">
            {project.title}
          </h3>
        </div>

        {caseStudy ? (
          <Link
            href={`/realisations/${project.slug}`}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-green-accent hover:text-green-accent"
          >
            <span>Voir le projet</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-green-accent hover:text-green-accent"
            >
              <span>{project.linkLabel || "Voir"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )
        )}
      </div>
    </article>
  );
}
