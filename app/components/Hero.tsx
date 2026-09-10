"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Play, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-canvas text-ink pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Subtle background radial dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "24px 24px",
          color: "var(--ink)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Top Centered Editorial Header Block */}
        <div className="mx-auto max-w-5xl text-center">
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
              <Sparkles className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              <span>Assurance Technology for Modern Auditors</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-normal leading-[1.0] tracking-tight text-ink">
              Financial Audit Assurance. Engineered for Microsoft Excel.
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg md:text-xl leading-relaxed text-body font-medium">
              Veri Audit helps audit firms and finance teams review large volumes of financial data faster. It extracts information from invoices and documents, reconciles transactions, detects anomalies, applies audit rules, and integrates with Excel. Auditors remain in control by reviewing and verifying data.
            </p>
          </Reveal>

          {/* Action CTAs */}
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:Veriaudit.com@gmail.com?subject=VeriAudit%20Product%20Walkthrough%20Request"
                className="inline-flex h-12 items-center gap-2 justify-center rounded-full bg-[#163326] px-7 text-sm font-semibold text-white hover:bg-[#1f4735] shadow-[0_10px_25px_-5px_rgba(22,51,38,0.35)] transition-all hover:scale-[1.02]"
              >
                <span>Book a Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="#demo-video"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-hairline bg-surface-card px-7 text-sm font-semibold text-ink hover:bg-surface-soft shadow-xs transition-all hover:scale-[1.02]"
              >
                <Play className="h-4 w-4 text-primary fill-primary/20" aria-hidden="true" />
                <span>Watch Demo</span>
              </Link>
            </div>
          </Reveal>

          {/* Trust proof bar */}
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Zero Cloud Uploads · 100% Local OCR
              </span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Active FBR IRIS CPR & Section 153 Math
              </span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Native Office JS Excel Add-in
              </span>
            </div>
          </Reveal>
        </div>

        {/* Dashboard Centerpiece — Full Width, High Contrast Windows/Excel Container */}
        <Reveal delay={0.3} className="mt-12 sm:mt-16">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border-2 border-[#163326]/20 bg-[#11241b] shadow-[0_36px_100px_-20px_rgba(22,51,38,0.35)] ring-1 ring-black/20">
            {/* Windows 11 / Excel App Chrome Title Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0c1a13] px-4 py-2.5 text-xs text-white/70">
              <div className="flex items-center gap-3">
                {/* Windows Window Controls */}
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/10">
                  <span className="rounded bg-emerald-700/60 px-1.5 py-0.5 text-[10px] font-bold text-emerald-200">
                    XLSX
                  </span>
                  <span className="font-mono text-[11px] text-white/80 truncate">
                    VeriAudit_WorkingPaper_ScheduleIII_FY24.xlsx — Excel
                  </span>
                </div>
              </div>

              {/* Status indicator badges */}
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950 px-2 py-0.5 text-emerald-300 border border-emerald-500/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Deterministic Engine
                </span>
                <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-white/80">
                  ICAP Compliant
                </span>
              </div>
            </div>

            {/* High-Resolution Screenshot Image */}
            <div className="p-1 sm:p-2 bg-[#0e2118]">
              <Image
                src="/hero.png"
                alt="VeriAudit running inside Microsoft Excel, showing the Validation Summary and Review Dashboard"
                width={1536}
                height={1024}
                priority
                className="h-auto w-full rounded-lg object-cover shadow-inner"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
