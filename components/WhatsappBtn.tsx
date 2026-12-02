"use client";

import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "@/content";

export const WhatsappBtn = () => {
  return (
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
  );
};