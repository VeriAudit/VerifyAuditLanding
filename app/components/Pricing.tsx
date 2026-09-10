"use client";

import React from "react";
import { Check, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const tiers = [
  {
    label: "Solo Practice",
    entities: "10",
    entitiesUnit: "audit entities",
    price: "₨ 30,000",
    priceUnit: "/ year",
    perEntity: "₨ 3,000 per entity",
    desc: "For independent audit practitioners managing up to 10 entities per year.",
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
    label: "Professional (Pro)",
    badge: "Most Popular · Recommended",
    entities: "25",
    entitiesUnit: "audit entities",
    price: "₨ 62,500",
    priceUnit: "/ year",
    perEntity: "₨ 2,500 per entity",
    desc: "Our most popular tier for expanding audit firms handling multiple concurrent engagements.",
    features: [
      "Everything in Solo Practice",
      "Multi-user engagement sharing",
      "4-tier auto-matching engine",
      "Executive exception memos (PDF)",
      "Priority WhatsApp & partner phone support",
      "Automated FBR IRIS Section 153 checks",
    ],
    featured: true, // Pro card in the middle with glowing border & lighter background
  },
  {
    label: "Enterprise Practice",
    entities: "50 - 100+",
    entitiesUnit: "audit entities",
    price: "₨ 1,12,500",
    priceUnit: "/ year",
    perEntity: "Starting ₨ 2,250 / entity",
    desc: "Designed for mid-market and multi-partner assurance practices with volume pooled licensing.",
    features: [
      "Everything in Professional",
      "Firm-wide volume pooled licensing",
      "Custom tax rate & WHT rules",
      "Historical audit trail exports",
      "EQR sign-off compliance blocks",
      "Dedicated onboarding manager",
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
    <section id="pricing" className="bg-canvas border-b border-hairline py-[100px] scroll-mt-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header Block */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="mb-sm inline-block font-sans text-xs uppercase tracking-[0.1em] font-semibold text-primary">
              The Solution · Licensing
            </span>
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
              Transparent, Audit-Ready Pricing.
            </h2>
            <p className="mx-auto mt-4 max-w-[600px] text-base sm:text-lg leading-[1.6] text-body font-normal">
              Audit is already complicated. We kept pricing simple: flat annual licensing with no per-seat games, unlimited users, and local execution.
            </p>
          </Reveal>
        </div>

        {/* 3 Cards Grid with Pro Card in Center with Lighter Background & Glowing Border */}
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3 items-stretch">
          {tiers.map((t, idx) => {
            const isFeatured = t.featured;

            return (
              <Reveal key={t.label} delay={idx * 0.08} className="h-full">
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl transition-all duration-300 ${
                    isFeatured
                      ? "bg-[#183a2c] dark:bg-[#1a3d2e] text-white p-7 sm:p-8 md:-translate-y-3 md:scale-[1.03] shadow-[0_20px_50px_rgba(20,184,166,0.3)] border-2 border-[#14B8A6] ring-4 ring-[#14B8A6]/20 z-20"
                      : "bg-surface-card text-ink p-6 sm:p-8 border border-hairline shadow-md hover:border-slate-400/40 z-10"
                  }`}
                >
                  {/* Floating Recommended Pill on Featured Pro Card */}
                  {isFeatured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#14B8A6] px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-[#042F2E] shadow-md flex items-center gap-1.5">
                      <Sparkles size={12} className="fill-[#042F2E]" />
                      <span>{t.badge}</span>
                    </div>
                  )}

                  <div>
                    {/* Tier Name */}
                    <div
                      className={`font-sans text-xs uppercase tracking-[0.1em] font-semibold ${
                        isFeatured ? "text-teal-300" : "text-primary"
                      }`}
                    >
                      {t.label}
                    </div>

                    {/* Monospace Price for Technical Precision */}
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
                        isFeatured ? "text-teal-300" : "text-muted"
                      }`}
                    >
                      {t.entities} {t.entitiesUnit} · {t.perEntity}
                    </div>

                    {/* Description */}
                    <p
                      className={`mt-3.5 text-xs sm:text-sm leading-[1.6] font-normal ${
                        isFeatured ? "text-white/85" : "text-body"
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
                              isFeatured ? "text-[#14B8A6]" : "text-primary"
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
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs sm:text-sm transition-all ${
                        isFeatured
                          ? "bg-[#14B8A6] text-[#042F2E] hover:bg-[#2DD4BF] shadow-[0_0_20px_rgba(20,184,166,0.45)] font-bold hover:scale-[1.02]"
                          : "bg-ink text-canvas hover:bg-primary shadow-xs hover:scale-[1.02] font-semibold"
                      }`}
                    >
                      <span>Book a call</span>
                      <ArrowRight size={14} className={isFeatured ? "stroke-[2.5]" : ""} />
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
            <span className="mx-2 hidden sm:inline" aria-hidden="true">·</span>
            <span className="block sm:inline mt-1 sm:mt-0 text-primary">Need 100+ entities? Volume pooled licensing available.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
