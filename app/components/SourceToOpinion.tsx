"use client";

import React from "react";
import {
  ArrowRight,
  Database,
  Cpu,
  FileCheck,
  Layers,
  ArrowRightCircle,
  FileSpreadsheet,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./Reveal";

const inputs = [
  {
    n: "01",
    label: "General Ledger & Trial Balance",
    detail: "Tally, Zoho, SAP, Oracle & Custom Excel exports",
    type: "CSV · XLSX · DB",
    cat: "recon",
  },
  {
    n: "02",
    label: "Commercial Bank Statements",
    detail: "HBL, Meezan, MCB, UBL, Alfalah & Standard Chartered",
    type: "PDF · Scanned",
    cat: "recon",
  },
  {
    n: "03",
    label: "FBR IRIS Tax Challans (CPR)",
    detail: "Section 153 CPRs, withholding tax receipts & ATL active filer lists",
    type: "FBR XML · PDF",
    cat: "tax",
  },
  {
    n: "04",
    label: "Statutory Payroll Records",
    detail: "EOBI schedules, Punjab ESSI & Sindh ESSI contributions",
    type: "Govt Portals",
    cat: "tax",
  },
  {
    n: "05",
    label: "Physical & Scanned Vouchers",
    detail: "Vendor invoices, GRNs, cash vouchers & purchase orders",
    type: "200 DPI OCR",
    cat: "fraud",
  },
];

const outputs = [
  {
    n: "01",
    label: "Schedule III Lead Schedules",
    detail: "Formula-linked balance sheet & P&L notes tied to trial balance",
    type: "Note 18 · Note 19",
    cat: "recon",
  },
  {
    n: "02",
    label: "3-Way Match & Bank Reconciliation",
    detail: "Reconciled ledger vs bank statement with variance log = 0.00",
    type: "BRS · WP-BK-01",
    cat: "recon",
  },
  {
    n: "03",
    label: "Section 153 WHT Compliance Schedule",
    detail: "Withholding tax variance report & challan-to-invoice cross match",
    type: "Tax WP · Sec 153",
    cat: "tax",
  },
  {
    n: "04",
    label: "ISA 450 Misstatement Schedule",
    detail: "Cumulative summary of unadjusted misstatements against materiality",
    type: "ISA 450 · PM Tie",
    cat: "fraud",
  },
  {
    n: "05",
    label: "ISA 700 Opinion Sign-off Package",
    detail: "Audit evidence file with cryptographic hash and partner review blocks",
    type: "ISA 700 · UDIN",
    cat: "fraud",
  },
];

const engineSteps = [
  "Local Subprocess OCR (Zero cloud upload)",
  "Deterministic 4-Tier Match Engine",
  "Section 153 Pakistani WHT Rules",
  "7 Forensic Fraud & Anomaly Scanners",
];

export function SourceToOpinion() {
  const [filter, setFilter] = React.useState<"all" | "recon" | "tax" | "fraud">("all");

  return (
    <section
      id="source-to-opinion"
      className="bg-canvas border-b border-hairline py-24 sm:py-32 scroll-mt-12 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header Block */}
        <div className="mb-14 max-w-3xl">
          <Reveal>
            <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.2em] font-bold text-primary">
              Deterministic Pipeline Architecture
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink font-normal leading-[1.05] tracking-tight">
              Every source in. The actual paper out.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-body max-w-2xl font-medium">
              Nothing re-keyed. Client general ledgers, commercial bank PDFs, FBR IRIS CPRs, and paper vouchers feed one deterministic engine — and formula-linked working papers write directly into Excel.
            </p>
          </Reveal>
        </div>

        {/* Interactive Filter Pills */}
        <Reveal delay={0.1}>
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-muted uppercase tracking-wider mr-2 font-bold">
              Simulate Pipeline:
            </span>
            {[
              { id: "all", label: "Complete Engagement Flow" },
              { id: "recon", label: "GL & Bank Reconciliation" },
              { id: "tax", label: "Section 153 WHT & FBR" },
              { id: "fraud", label: "Forensics & Misstatements" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id as typeof filter)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  filter === f.id
                    ? "bg-[#163326] text-white shadow-sm"
                    : "bg-surface-card border border-hairline text-body hover:text-ink hover:bg-surface-soft"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Flow Architecture Diagram Panel */}
        <Reveal delay={0.15}>
          <div className="relative rounded-3xl border-2 border-hairline/80 bg-surface-card/60 p-6 sm:p-8 lg:p-10 shadow-sm backdrop-blur-sm">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto_1fr] items-center">
              {/* Left Column: Raw Inputs Vault */}
              <div className="rounded-2xl border border-hairline bg-canvas p-5 sm:p-6 shadow-xs">
                <div className="flex items-center justify-between border-b border-hairline pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 text-amber-700">
                      <Database className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.16em] font-bold text-ink block">
                        Raw Ingestion Vault
                      </span>
                      <span className="text-[11px] text-muted">What comes in · 5 Source Formats</span>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-800">
                    Input Stream
                  </span>
                </div>

                <ul className="space-y-3">
                  {inputs.map((r) => {
                    const isDimmed = filter !== "all" && filter !== r.cat;
                    return (
                      <li
                        key={r.n}
                        className={`group relative rounded-xl border p-3.5 transition-all duration-200 ${
                          isDimmed
                            ? "opacity-35 bg-surface-soft/40 border-hairline"
                            : "bg-surface-card border-hairline hover:border-primary hover:shadow-xs"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold text-primary">
                            {r.n}
                          </span>
                          <span className="rounded bg-black/5 dark:bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted">
                            {r.type}
                          </span>
                        </div>
                        <div className="mt-1 font-sans text-sm font-semibold text-ink">
                          {r.label}
                        </div>
                        <div className="mt-0.5 text-xs text-body leading-snug">
                          {r.detail}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Center Column: High-Powered Deterministic Engine Core */}
              <div className="flex flex-col items-center justify-center py-4 lg:py-0 px-2 lg:px-4">
                {/* Visual Flow Indicator Top */}
                <div className="hidden lg:flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 mb-3">
                  <span>Deterministic Flow</span>
                </div>

                {/* Central Engine Visual Core */}
                <div className="relative w-full max-w-xs rounded-3xl border-2 border-emerald-500/40 bg-[#163326] p-7 text-center text-white shadow-[0_20px_50px_rgba(22,51,38,0.35)] ring-4 ring-emerald-500/10">
                  {/* Glowing Pulse Aura */}
                  <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/20 via-transparent to-emerald-500/20 opacity-70 blur-lg -z-10" />

                  {/* Core Icon with Animated Orbit Ring */}
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0f241a] border border-emerald-400/40 shadow-inner mb-4">
                    <Cpu className="h-8 w-8 text-emerald-300 animate-pulse" />
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-normal text-white">
                    VeriAudit
                  </h3>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300 font-bold mt-1">
                    Deterministic Engine Core
                  </div>

                  <div className="my-4 border-t border-white/15" />

                  {/* Engine Verification Steps */}
                  <div className="space-y-2 text-left">
                    {engineSteps.map((step) => (
                      <div key={step} className="flex items-center gap-2 text-xs text-white/90">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        <span className="font-sans text-[11px] font-medium leading-tight">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-lg bg-[#0e2118] px-2.5 py-1.5 font-mono text-[10px] text-emerald-300 border border-emerald-500/30 font-semibold">
                    0 Hallucinations · 100% Reproducible
                  </div>
                </div>

                {/* Directional Flow Badge */}
                <div className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-600/20">
                  <span>Inputs</span>
                  <ArrowRight size={12} />
                  <span>Engine</span>
                  <ArrowRight size={12} />
                  <span>Excel WPs</span>
                </div>
              </div>

              {/* Right Column: Working Papers Output */}
              <div className="rounded-2xl border border-hairline bg-canvas p-5 sm:p-6 shadow-xs">
                <div className="flex items-center justify-between border-b border-hairline pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600/15 text-emerald-700">
                      <FileSpreadsheet className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.16em] font-bold text-ink block">
                        Statutory Audit Workpapers
                      </span>
                      <span className="text-[11px] text-muted">What comes out · Direct to Excel</span>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-600/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                    Formula-Backed
                  </span>
                </div>

                <ul className="space-y-3">
                  {outputs.map((r) => {
                    const isDimmed = filter !== "all" && filter !== r.cat;
                    return (
                      <li
                        key={r.n}
                        className={`group relative rounded-xl border p-3.5 transition-all duration-200 ${
                          isDimmed
                            ? "opacity-35 bg-surface-soft/40 border-hairline"
                            : "bg-surface-card border-hairline hover:border-emerald-600 hover:shadow-xs"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold text-emerald-700">
                            {r.n}
                          </span>
                          <span className="rounded bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200/60">
                            {r.type}
                          </span>
                        </div>
                        <div className="mt-1 font-sans text-sm font-semibold text-ink">
                          {r.label}
                        </div>
                        <div className="mt-0.5 text-xs text-body leading-snug">
                          {r.detail}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Bottom Proof Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5 text-xs text-muted font-mono">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>30+ working paper schedules filed before fieldwork ends</span>
              </span>
              <span className="text-[11px] uppercase tracking-wider">
                Fig. 02 · Full Source-to-Opinion Tracing
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
