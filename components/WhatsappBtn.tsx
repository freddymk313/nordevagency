"use client";

import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { MOBILE_BAR_CONTENT, WHATSAPP_URL } from "@/content";

export const WhatsappBtn = () => {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <div className="hidden md:block fixed bottom-6 right-6 z-40 group">
        <div className="flex absolute right-full mr-5 top-1/2 -translate-y-1/2 px-4 py-2 bg-card border border-border text-foreground text-xs font-bold rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 whitespace-nowrap shadow-xl pointer-events-none">
          Besoin d&apos;aide&nbsp;?{" "}
          <span className="text-green-accent-deep ml-1.5">Contactez-nous</span>
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-card border-r border-t border-border rotate-45" />
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-16 h-16 bg-[#0A0A0A] border border-white/10 text-white rounded-full flex items-center justify-center shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-green-accent/60 hover:scale-105 active:scale-95"
          aria-label="Écrire sur WhatsApp"
        >
          <FaWhatsapp className="w-7 h-7 transition-colors group-hover:text-green-accent" />
          <div className="absolute top-0.5 right-0.5 w-4 h-4 bg-green-accent border-2 border-[#0A0A0A] rounded-full" />
        </a>
      </div>

      {/* Mobile Sticky Bottom Bar (<768px) */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 h-[72px] bg-background border-t border-border px-4 flex items-center">
        <a
          href={MOBILE_BAR_CONTENT.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full min-h-[48px] items-center justify-center gap-3 rounded-full bg-green-accent px-6 py-3 font-display text-sm font-bold text-black active:scale-[0.99] transition-transform"
        >
          <span>{MOBILE_BAR_CONTENT.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </>
  );
};