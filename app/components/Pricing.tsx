"use client";

import React from "react";
import { Check, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const tiers = [
  {
    label: "Solo / Boutique Practice",
    entities: "10",
    entitiesUnit: "audit entities",
    price: "₨ 30,000",
    priceUnit: "/ month",
    perEntity: "₨ 3,000 per entity",
    desc: "For independent audit practitioners managing up to 10 entities per month.",
    features: [
      "Full Microsoft Excel Add-in access",
      "Unlimited local Tesseract OCR",
      "Exact & WHT reconciliation",
      "All 7 forensic anomaly scanners",
      "Schedule III lead schedules",
    ],
    featured: false,
  },
  {
    label: "Growing Firm",
    badge: "Most Popular · Recommended",
    entities: "25",
    entitiesUnit: "audit entities",
    price: "₨ 62,500",
    priceUnit: "/ month",
    perEntity: "₨ 2,500 per entity",
    desc: "Our most popular tier for expanding audit firms handling multiple concurrent engagements.",
    features: [
      "Everything in Solo / Boutique",
      "Multi-user engagement sharing",
      "4-tier auto-matching engine",
      "Executive exception memos (PDF)",
      "Priority WhatsApp & partner phone support",
      "Automated FBR IRIS Section 153 checks",
    ],
    featured: true, // Dramatic deep green card jumping out!
  },
  {
    label: "Mid-size Practice",
    entities: "50",
    entitiesUnit: "audit entities",
    price: "₨ 1,12,500",
    priceUnit: "/ month",
    perEntity: "₨ 2,250 per entity",
    desc: "Designed for mid-market assurance practices handling complex groups and branch networks.",
    features: [
      "Everything in Growing Firm",
      "Custom tax rate & WHT rules",
      "Historical audit trail exports",
      "Custom lead schedule templates",
      "Dedicated onboarding manager",
    ],
    featured: false,
  },
  {
    label: "Multi-partner Firm",
    entities: "100",
    entitiesUnit: "audit entities",
    price: "₨ 2,10,000",
    priceUnit: "/ month",
    perEntity: "₨ 2,100 per entity",
    desc: "For large partnership practices requiring high entity volumes and firm-wide compliance controls.",
    features: [
      "Everything in Mid-size Practice",
      "Firm-wide volume pooled licensing",
      "Custom ERP integration assistance",
      "EQR sign-off compliance blocks",
      "Quarterly regulatory update packs",
    ],
    featured: false,
  },
];

const inclusions = [
  "Pay for the audit",
  "Unlimited storage",
  "Unlimited OCR",
  "Unlimited LLM",
  "Unlimited team members",
  "Zero data leaves your machine",
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-canvas border-b border-hairline py-24 sm:py-32 scroll-mt-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Header Block */}
        <div className="mb-16 max-w-3xl">
          <Reveal>
            <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.2em] font-bold text-primary">
              The Solution · Licensing
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink font-normal leading-[1.05] tracking-tight">
              discover our products
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-body max-w-2xl font-medium">
              Audit is already complicated. We kept pricing simple: flat monthly licensing with no per-seat games, unlimited users, and local execution.
            </p>
          </Reveal>
        </div>

        {/* 4 Cards Grid with Featured Card Elevated & Scaled */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-7 items-stretch pt-4">
          {tiers.map((t, idx) => {
            const isFeatured = t.featured;

            return (
              <Reveal key={t.label} delay={idx * 0.08} className="h-full">
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl transition-all duration-300 ${
                    isFeatured
                      ? "bg-[#163326] text-white p-7 sm:p-8 xl:-translate-y-4 xl:scale-105 shadow-[0_28px_70px_-10px_rgba(22,51,38,0.5)] border-2 border-emerald-400 ring-4 ring-emerald-500/20 z-20"
                      : "bg-surface-card text-ink p-6 sm:p-7 border border-hairline shadow-sm hover:shadow-md z-10"
                  }`}
                >
                  {/* Floating Recommended Pill on Featured Card */}
                  {isFeatured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-400 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-[#163326] shadow-md flex items-center gap-1.5">
                      <Sparkles size={12} className="fill-[#163326]" />
                      <span>{t.badge}</span>
                    </div>
                  )}

                  <div>
                    {/* Tier Name */}
                    <div
                      className={`font-mono text-xs uppercase tracking-wider font-bold ${
                        isFeatured ? "text-emerald-300" : "text-primary"
                      }`}
                    >
                      {t.label}
                    </div>

                    {/* Price */}
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span
                        className={`font-mono font-bold tracking-tight ${
                          isFeatured ? "text-4xl sm:text-[42px] text-white" : "text-3xl sm:text-[38px] text-ink"
                        }`}
                      >
                        {t.price}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isFeatured ? "text-white/70" : "text-muted"
                        }`}
                      >
                        {t.priceUnit}
                      </span>
                    </div>

                    {/* Volume subline */}
                    <div
                      className={`mt-1 font-mono text-[11px] font-semibold ${
                        isFeatured ? "text-emerald-300" : "text-muted"
                      }`}
                    >
                      {t.entities} {t.entitiesUnit} · {t.perEntity}
                    </div>

                    {/* Description */}
                    <p
                      className={`mt-3.5 text-xs sm:text-sm leading-relaxed ${
                        isFeatured ? "text-white/85 font-medium" : "text-body"
                      }`}
                    >
                      {t.desc}
                    </p>

                    <div
                      className={`my-6 border-t ${
                        isFeatured ? "border-white/15" : "border-hairline"
                      }`}
                    />

                    {/* Feature bullet list */}
                    <ul className="space-y-3">
                      {t.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-xs sm:text-sm">
                          <Check
                            size={16}
                            strokeWidth={2.5}
                            className={`mt-0.5 shrink-0 ${
                              isFeatured ? "text-emerald-400" : "text-primary"
                            }`}
                          />
                          <span
                            className={
                              isFeatured
                                ? "text-white/95 font-medium"
                                : "text-body font-medium"
                            }
                          >
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="mt-8 pt-4">
                    <a
                      href={`mailto:Veriaudit.com@gmail.com?subject=Inquiry%20for%20${encodeURIComponent(
                        t.label
                      )}`}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs sm:text-sm font-semibold transition-all ${
                        isFeatured
                          ? "bg-emerald-400 text-[#163326] hover:bg-emerald-300 shadow-md hover:shadow-lg font-bold"
                          : "bg-ink text-canvas hover:bg-primary shadow-xs hover:scale-[1.02]"
                      }`}
                    >
                      <span>Book a call</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Inclusions Pill Bar */}
        <Reveal delay={0.3}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-2.5">
            {inclusions.map((label) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-card px-4 py-1.5 text-xs font-medium text-ink shadow-xs"
              >
                <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>

          {/* Footer Note */}
          <div className="mt-6 text-center font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <span>All features in every plan.</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Free trial covers your first entity audit.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
