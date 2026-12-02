"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Landmark } from "lucide-react";
import { PRICING_CONTENT } from "@/content";

function PaymentLogos() {
  return (
    <div
      aria-label="Moyens de paiement acceptés"
      className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
    >
      {/* Airtel Money */}
      <div
        title="Airtel Money"
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3.5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0"
          fill="none"
        >
          <rect width="24" height="24" rx="6" fill="#E40000" />
          <path
            d="M14.8 6.8c-2.6 0-5.4 2.2-6.3 5.2-.7 2.2.2 4.3 2.1 4.9 1.6.5 3.6-.3 4.8-1.9.6-.8.3-1.7-.5-1.9-.7-.2-1.4.2-1.9.8-.6.7-1.4 1.1-2 .9-.8-.2-1.1-1.2-.8-2.3.5-1.7 2.3-3.1 4-3.1.9 0 1.4.4 1.5 1.1.1.7.7 1.1 1.4.9.7-.2 1.1-.9.9-1.7-.3-1.7-1.6-2.9-3.2-2.9Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="text-xs font-semibold tracking-tight text-foreground">
          airtel <span className="font-normal text-[#525252]">money</span>
        </span>
      </div>

      {/* Orange Money */}
      <div
        title="Orange Money"
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3.5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0"
          fill="none"
        >
          <rect width="24" height="24" rx="6" fill="#FF7900" />
          <path
            d="M6.5 10.5h7.2l-2.1-2.1 1.3-1.3L17.3 11.5l-4.4 4.4-1.3-1.3 2.1-2.1H6.5v-2Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="text-xs font-semibold tracking-tight text-foreground">
          Orange <span className="font-normal text-[#525252]">Money</span>
        </span>
      </div>

      {/* M-Pesa */}
      <div
        title="M-Pesa"
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3.5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0"
          fill="none"
        >
          <rect width="24" height="24" rx="6" fill="#00A651" />
          <path
            d="M6.5 16V8h2.2l2.1 4.1L12.9 8h2.2v8h-2v-4.6l-1.8 3.3h-1l-1.8-3.3V16h-2Z"
            fill="#FFFFFF"
          />
          <circle cx="17.6" cy="14.6" r="1.4" fill="#E60000" />
        </svg>
        <span className="text-xs font-bold tracking-tight text-foreground">
          M-PESA
        </span>
      </div>

      {/* Visa */}
      <div
        title="Carte Visa"
        className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-background px-4"
      >
        <span className="font-display text-sm font-extrabold italic tracking-wider text-[#1A1F71]">
          VISA
        </span>
      </div>

      {/* Mastercard */}
      <div
        title="Mastercard"
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3.5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 28 18"
          className="h-4 w-6 shrink-0"
          fill="none"
        >
          <circle cx="10.5" cy="9" r="7" fill="#EB001B" />
          <circle cx="17.5" cy="9" r="7" fill="#F79E1B" fillOpacity="0.9" />
        </svg>
        <span className="text-xs font-semibold tracking-tight text-foreground">
          mastercard
        </span>
      </div>

      {/* Virement bancaire */}
      <div
        title="Virement bancaire"
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3.5"
      >
        <Landmark className="h-4 w-4 text-green-accent-deep" />
        <span className="text-xs font-semibold tracking-tight text-foreground">
          Virement
        </span>
      </div>
    </div>
  );
}

export default function Pricing() {
  const visibleTiers = PRICING_CONTENT.tiers.slice(0, 3);

  return (
    <section
      id="tarifs"
      className="relative border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            <span className="text-foreground/55">
              {PRICING_CONTENT.headingMuted}
            </span>{" "}
            <span className="font-serif italic font-normal text-foreground">
              {PRICING_CONTENT.headingHighlight}
            </span>
          </h2>

          {PRICING_CONTENT.subtitle && (
            <p className="mx-auto mt-5 max-w-2xl text-balance font-sans text-base leading-relaxed text-[#525252] sm:text-lg">
              {PRICING_CONTENT.subtitle}
            </p>
          )}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {visibleTiers.map((t, i) => {
            const isHighlighted = Boolean(t.highlighted);

            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  delay: i * 0.06,
                  duration: 0.45,
                  ease: "easeOut",
                }}
                className={`relative flex h-full flex-col rounded-3xl border p-7 transition-colors duration-200 sm:p-8 ${
                  isHighlighted
                    ? "border-green-accent bg-green-accent/[0.04]"
                    : "border-border bg-card"
                }`}
              >
                <div className="mb-6">
                  <div className="flex min-h-[28px] items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                      {t.name}
                    </h3>
                    {t.badge && (
                      <span
                        className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
                          isHighlighted
                            ? "bg-green-accent text-black"
                            : "border border-border bg-muted text-foreground/75"
                        }`}
                      >
                        {t.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                      {t.price}
                    </span>
                    {t.period && (
                      <span className="text-sm font-medium text-[#525252]">
                        {t.period}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                    {t.description}
                  </p>
                </div>

                <ul className="mb-8 flex-1 space-y-3.5 border-t border-border/80 pt-6">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#525252]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-accent/20 text-green-accent-deep">
                        <Check className="h-3 w-3 stroke-[2.75]" />
                      </span>
                      <span
                        className={
                          isHighlighted ? "font-medium text-foreground" : ""
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto inline-flex min-h-[48px] items-center justify-center rounded-full px-6 py-3 font-display text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                    isHighlighted
                      ? "bg-green-accent text-black hover:brightness-95"
                      : "border border-border bg-background text-foreground hover:bg-muted"
                  }`}
                >
                  {t.cta}
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Devis sur mesure & moyens de paiement */}
        <div className="mt-12 rounded-3xl border border-border bg-muted/35 p-7 text-center sm:p-9">
          <p className="mx-auto max-w-2xl font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {PRICING_CONTENT.quoteText}
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href={PRICING_CONTENT.quoteCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-border bg-background px-6 py-3 font-display text-sm font-semibold text-foreground transition-colors hover:border-green-accent-deep hover:text-green-accent-deep"
            >
              <span>{PRICING_CONTENT.quoteCtaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          <PaymentLogos />

          <p className="mt-4 text-xs font-medium text-[#525252]">
            {PRICING_CONTENT.currencyNote}
          </p>
        </div>
      </div>
    </section>
  );
}