"use client";

import { Mail, Phone, Instagram, ArrowUp, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FOOTER_CONTENT } from "@/content";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeLegal, setActiveLegal] = useState<{
    label: string;
    content: string;
  } | null>(null);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!activeLegal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLegal(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLegal]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-border bg-background pt-16 pb-10 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Colonne 1: Marque & positionnement */}
          <div className="space-y-4 lg:col-span-4">
            {/* <Link
              href="/"
              className="inline-block transition-opacity duration-200 hover:opacity-80"
            >
              <Image
                src={FOOTER_CONTENT.logo}
                height={48}
                width={176}
                alt={FOOTER_CONTENT.logoAlt}
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
            </Link> */}
            <Link href="/" className="inline-block shrink-0" aria-label="Nordev Agency accueil">
            <div className="flex items-center">
              <div className="lg:hidden">
                <Image
                  src="/logo/logo-2.jpg"
                  height={48}
                  width={200}
                  alt="Nordev Agency logo"
                  priority
                  className="h-auto rounded-md object-contain mix-blend-multiply"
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

            <p className="max-w-xs font-sans text-sm leading-relaxed text-[#525252]">
              {FOOTER_CONTENT.description}
            </p>

            <div className="pt-1">
              <a
                href={FOOTER_CONTENT.socialHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={FOOTER_CONTENT.socialLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-200 hover:border-green-accent-deep hover:text-green-accent-deep"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Colonne 2: Explorer */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#525252]">
              {FOOTER_CONTENT.exploreHeading}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_CONTENT.exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-sm font-medium text-foreground/85 transition-colors duration-200 hover:text-green-accent-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3: Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#525252]">
              {FOOTER_CONTENT.contactHeading}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${FOOTER_CONTENT.email}`}
                  className="group inline-flex items-center gap-2.5 py-1 text-sm font-medium text-foreground/85 transition-colors duration-200 hover:text-green-accent-deep"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#525252] transition-colors group-hover:text-green-accent-deep" />
                  <span className="truncate">{FOOTER_CONTENT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={FOOTER_CONTENT.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 py-1 text-sm font-medium text-foreground/85 transition-colors duration-200 hover:text-green-accent-deep"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#525252] transition-colors group-hover:text-green-accent-deep" />
                  <span>{FOOTER_CONTENT.phone}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 4: Réseaux & retour en haut */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-2 lg:items-end lg:text-right">
            <div>
              <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#525252]">
                {FOOTER_CONTENT.socialHeading}
              </h3>
              <a
                href={FOOTER_CONTENT.socialHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-sm font-medium text-foreground/85 transition-colors duration-200 hover:text-green-accent-deep"
              >
                {FOOTER_CONTENT.socialLabel}
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className={`group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-background px-4 text-xs font-semibold text-foreground transition-all duration-200 hover:border-green-accent-deep hover:text-green-accent-deep ${
                showScrollTop
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            >
              <span>Haut de page</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Barre inférieure */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-xs text-[#525252] md:flex-row">
          <p className="font-medium">{FOOTER_CONTENT.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {FOOTER_CONTENT.legalLinks.map((legal) => (
              <button
                key={legal.id}
                type="button"
                onClick={() =>
                  setActiveLegal({
                    label: legal.label,
                    content: legal.content,
                  })
                }
                className="min-h-[40px] px-1 font-medium text-[#525252] transition-colors duration-200 hover:text-foreground"
              >
                {legal.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {activeLegal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setActiveLegal(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-border bg-background p-7 text-foreground shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="legal-modal-title"
                className="font-display text-xl font-semibold text-foreground"
              >
                {activeLegal.label}
              </h3>
              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                aria-label="Fermer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[#525252]">
              {activeLegal.content}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}