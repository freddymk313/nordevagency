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

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#0A0A0A] relative overflow-hidden border-t border-white/5 pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          {/* Colonne 1: Branding */}
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-80"
            >
              <Image
                src={FOOTER_CONTENT.logo}
                height={50}
                width={180}
                alt={FOOTER_CONTENT.logoAlt}
                loading="lazy"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-[#A3A3A3] font-sans text-sm leading-relaxed max-w-xs">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          {/* Colonne 2: Explorer */}
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-6">
              {FOOTER_CONTENT.exploreHeading}
            </h3>
            <ul className="space-y-3.5">
              {FOOTER_CONTENT.exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#A3A3A3] hover:text-green-accent transition-all duration-300 group flex items-center gap-3 text-sm font-medium py-1"
                  >
                    <span className="w-0 h-px bg-green-accent group-hover:w-4 transition-all duration-300" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3: Contact */}
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-6">
              {FOOTER_CONTENT.contactHeading}
            </h3>
            <ul className="space-y-5">
              <li>
                <a
                  href={`mailto:${FOOTER_CONTENT.email}`}
                  className="group flex items-center gap-4"
                >
                  <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl text-white flex items-center justify-center group-hover:bg-green-accent group-hover:text-black transition-all duration-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-[#A3A3A3] uppercase tracking-widest">
                      E-mail
                    </div>
                    <div className="text-[#CFCFCF] group-hover:text-white transition-colors text-sm truncate">
                      {FOOTER_CONTENT.email}
                    </div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={FOOTER_CONTENT.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4"
                >
                  <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl text-white flex items-center justify-center group-hover:bg-green-accent group-hover:text-black transition-all duration-300 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-[#A3A3A3] uppercase tracking-widest">
                      WhatsApp
                    </div>
                    <div className="text-[#CFCFCF] group-hover:text-white transition-colors text-sm">
                      {FOOTER_CONTENT.phone}
                    </div>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 4: Suivez-nous */}
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-6">
              {FOOTER_CONTENT.socialHeading}
            </h3>
            <div className="space-y-6">
              <a
                href={FOOTER_CONTENT.socialHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm font-medium text-[#CFCFCF] hover:text-white transition-colors"
              >
                <span className="w-10 h-10 bg-white/5 border border-white/10 text-white rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300 shrink-0">
                  <Instagram className="w-4 h-4" />
                </span>
                <span>{FOOTER_CONTENT.socialLabel}</span>
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                className={`group flex items-center gap-3 transition-all duration-500 ${
                  showScrollTop
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <span className="text-xs font-bold text-white uppercase tracking-[0.2em]">
                  Haut de page
                </span>
                <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white group-hover:bg-green-accent group-hover:text-black group-hover:border-green-accent transition-all duration-300">
                  <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#A3A3A3] text-xs font-medium">
            {FOOTER_CONTENT.copyright}
          </p>

          <div className="flex gap-6">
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
                className="text-xs font-medium text-[#A3A3A3] hover:text-white transition-colors min-h-[44px] px-1"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActiveLegal(null)}
        >
          <div
            className="w-full max-w-md rounded-[2rem] border border-border bg-card p-8 text-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="legal-modal-title"
                className="font-display text-xl font-bold text-foreground"
              >
                {activeLegal.label}
              </h3>
              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                aria-label="Fermer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[#5F5F5F]">
              {activeLegal.content}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}