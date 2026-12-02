"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { PROJECTS_CONTENT, type ProjectCard } from "@/content";

export default function Portfolio() {
  const cards = PROJECTS_CONTENT.cards;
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
      cards.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    );
    setActiveIndex(idx);
  };

  useEffect(() => {
    updateActiveIndex();
    window.addEventListener("resize", updateActiveIndex, { passive: true });
    return () => window.removeEventListener("resize", updateActiveIndex);
  }, [cards.length]);

  const scrollBySlide = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;

    const nextIdx = (activeIndex + dir + cards.length) % cards.length;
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
    <section
      id="realisations"
      className="relative border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#525252] sm:text-sm">
            {PROJECTS_CONTENT.label}
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            <span className="text-foreground/55">Réalisations récentes.</span>{" "}
            <span className="font-serif italic font-normal text-foreground">
              Résultats concrets.
            </span>
          </h2>
        </div>

        {/* Rail horizontal scrollable */}
        <div
          ref={trackRef}
          onScroll={updateActiveIndex}
          className="-mx-4 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
        >
          {cards.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </div>

        {/* Navigation simple cohérente avec le reste du site */}
        <div className="mt-8 flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => scrollBySlide(-1)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-green-accent-deep hover:text-green-accent-deep sm:px-5"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Précédent</span>
          </button>

          <span className="min-w-[64px] text-center font-display text-sm tabular-nums text-[#525252]">
            <span className="font-semibold text-foreground">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>{" "}
            / {String(cards.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => scrollBySlide(1)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-green-accent-deep hover:text-green-accent-deep sm:px-5"
          >
            <span>Suivant</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function PortfolioCard({ project }: { project: ProjectCard }) {
  if (project.isPlaceholder) {
    return (
      <article
        data-slide
        className="flex w-[86vw] max-w-[520px] shrink-0 snap-start flex-col rounded-3xl border border-dashed border-border bg-muted/40 p-8 text-center sm:w-[60vw] lg:w-[44vw]"
      >
        <div className="flex flex-1 flex-col items-center justify-center gap-6 py-8">
          <h3 className="max-w-xs font-serif italic text-2xl font-normal leading-snug text-foreground sm:text-3xl">
            {project.title}
          </h3>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-green-accent px-6 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:brightness-95 active:scale-[0.98]"
          >
            <span>{project.linkLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article
      data-slide
      className="group flex w-[86vw] max-w-[540px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-green-accent/70 sm:w-[62vw] lg:w-[45vw]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
        {project.image && (
          <Image
            src={project.image}
            alt={project.alt || project.title}
            fill
            sizes="(max-width: 640px) 86vw, (max-width: 1024px) 62vw, 45vw"
            loading="lazy"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          {project.category && (
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-green-accent-deep">
              {project.category}
            </div>
          )}
          <h3 className="mt-0.5 truncate font-display text-base font-semibold text-foreground sm:text-lg">
            {project.title}
          </h3>
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-green-accent-deep hover:text-green-accent-deep"
          >
            <span>{project.linkLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}