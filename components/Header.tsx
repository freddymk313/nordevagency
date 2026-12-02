"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { HEADER_CONTENT } from "@/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-0 inset-x-0 z-50"
    >
      <div
        className={`relative backdrop-blur-md transition-all duration-200 ${
          scrolled
            ? "border-b border-border bg-background/95 py-3"
            : "border-b border-transparent bg-background/90 py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="Nordev Agency accueil">
            <div className="flex items-center">
              <div className="lg:hidden">
                <Image
                  src="/logo/logo-1.jpg"
                  height={40}
                  width={40}
                  alt="Nordev Agency logo"
                  priority
                  className="h-10 w-10 rounded-md object-contain mix-blend-multiply"
                />
              </div>
              <div className="hidden lg:block">
                <Image
                  src="/logo/logo-2.jpg"
                  height={48}
                  width={200}
                  alt="Nordev Agency logo"
                  priority
                  className="h-auto w-[185px] xl:w-[200px] rounded-md object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-6 lg:gap-8 md:flex"
          >
            {HEADER_CONTENT.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group relative whitespace-nowrap py-2 text-sm font-medium text-foreground/85 transition-colors hover:text-foreground"
              >
                <span>{l.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-green-accent-deep transition-transform duration-200 group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={HEADER_CONTENT.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden shrink-0 items-center justify-center gap-3 rounded-full bg-green-accent py-1.5 pl-5 pr-2 font-display text-sm font-semibold text-black transition-all duration-200 hover:brightness-95 active:scale-[0.98] md:inline-flex whitespace-nowrap"
          >
            <span>{HEADER_CONTENT.ctaLabel}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-colors group-hover:bg-neutral-100">
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-b border-border bg-background md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {HEADER_CONTENT.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3.5 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={HEADER_CONTENT.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-green-accent px-6 py-3 font-display text-base font-semibold text-black transition hover:brightness-95"
              >
                <span>{HEADER_CONTENT.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}