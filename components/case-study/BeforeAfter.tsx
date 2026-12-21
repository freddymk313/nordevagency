"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

type BeforeAfterProps = {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
};

export default function BeforeAfter({ before, after }: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos((p) => Math.max(0, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos((p) => Math.min(100, p + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Comparer l’avant et l’après"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pos}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onKeyDown={handleKeyDown}
      style={{ touchAction: "pan-y" }}
      className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[2rem] border border-border bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-green-accent"
    >
      <img
        src={before.src}
        alt={before.alt}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
      />

      <img
        src={after.src}
        alt={after.alt}
        draggable={false}
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
      />

      <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
        Avant
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-green-accent/40 bg-background/90 px-3 py-1 text-xs font-semibold text-green-accent-deep backdrop-blur-sm">
        Après
      </span>

      <div
        aria-hidden="true"
        style={{ left: `${pos}%` }}
        className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
      >
        <div className="h-full w-0.5 bg-green-accent shadow-sm" />
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-md">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}
