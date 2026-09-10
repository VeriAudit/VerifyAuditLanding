"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Layers,
  FileSpreadsheet,
  Workflow,
} from "lucide-react";
import { Reveal } from "./Reveal";

type StageKey = "ingest" | "match" | "report";

type StageData = {
  key: StageKey;
  step: string;
  shortTitle: string;
  headline: string;
  summary: string;
  tag: string;
  bullets: string[];
  mock: {
    sheet: string;
    title: string;
    badge: string;
    headers: string[];
    rows: Array<{
      col1: string;
      col2: string;
      col3: string;
      status: string;
    }>;
    footer: string;
  };
};

const stages: StageData[] = [
  {
    key: "ingest",
    step: "01",
    shortTitle: "Ingest & Extract",
    headline: "Multi-Source Document Ingestion & Local OCR",
    summary:
      "Drop client bank statements, vendor tax invoices, withholding tax challans, and payroll summaries in PDF, JPG, PNG, or XLSX. Automatic 200 DPI subprocess OCR extracts verified data with zero cloud uploads.",
    tag: "Tesseract 5.x · 0 Cloud Send",
    bullets: [
      "Subprocess isolation with hard 60s compute timeouts",
      "Native parsing for HBL, Meezan, MCB, UBL, and Alfalah statements",
      "FBR IRIS CPR & Section 153 tax challan validation",
    ],
    mock: {
      sheet: "INGESTION_QUEUE.xlsx",
      title: "Active Evidence Ingestion Queue",
      badge: "Local OCR Active",
      headers: ["Voucher ID", "Source Doc", "Extracted", "Security"],
      rows: [
        { col1: "VCH-2024-001", col2: "HBL_Stmt_May.pdf", col3: "1,420 rows", status: "Zero Cloud Send" },
        { col1: "VCH-2024-002", col2: "Invoices_Batch.pdf", col3: "48 Invoices", status: "Local 200 DPI" },
        { col1: "VCH-2024-003", col2: "FBR_WHT_CPR.pdf", col3: "Sec 153 Math", status: "Verified Filer" },
      ],
      footer: "Local Tesseract 5.x Subprocess · Zero Data Retention",
    },
  },
  {
    key: "match",
    step: "02",
    shortTitle: "Deterministic Matching",
    headline: "4-Tier Reconciliation & Forensic Scanners",
    summary:
      "Reconcile GL accounts against bank statements and vendor ledgers automatically. 100% exact, Section 153 WHT-adjusted matching, fuzzy narration matches, and Benford's Law distribution conformity across 100% of transactions.",
    tag: "Sec 153 Math · Benford's Law",
    bullets: [
      "100% population testing eliminating audit sampling risk",
      "7 deterministic forensic anomaly scanners (R-BEN-02, R-DUP-01)",
      "Automated Tenth Schedule ATL non-filer surcharge detection",
    ],
    mock: {
      sheet: "RECON_MATRIX.xlsx",
      title: "GL ↔ Bank Statement Matching Engine",
      badge: "4-Tier Matching",
      headers: ["Bank Tx #", "Ledger Entry", "Matched Amount", "Variance"],
      rows: [
        { col1: "TXN-88402 (HBL)", col2: "GL-AP-99021", col3: "PKR 1,200,000", status: "Exact Match (100%)" },
        { col1: "TXN-88403 (MCB)", col2: "GL-AP-99024", col3: "PKR 450,000", status: "WHT-Adjusted (96%)" },
        { col1: "TXN-88405 (UBL)", col2: "GL-AP-99030", col3: "PKR 820,000", status: "1:N Split Reconciled" },
      ],
      footer: "0 Variance · Immutable Timestamped Audit Logs",
    },
  },
  {
    key: "report",
    step: "03",
    shortTitle: "ISA Working Papers",
    headline: "Formula-Linked Workpapers Inside Excel",
    summary:
      "Export fully reconciled, formula-linked Schedule III lead schedules directly into your firm's standard Excel workbooks. Every exported cell contains an immutable audit trail back to source vouchers for partner sign-off.",
    tag: "ExcelApi 1.3+ · ISA 700 Ready",
    bullets: [
      "Dynamic formulas tied directly to active Excel cells",
      "Live cross-referencing to underlying scanned evidence",
      "Compatible with your firm's existing custom review templates",
    ],
    mock: {
      sheet: "SCHEDULE_III_LEAD.xlsx",
      title: "Schedule III Lead Schedule Generator",
      badge: "ISA 700 Ready",
      headers: ["Schedule Line", "Audited Balance", "Prior Year", "WP Lead Ref"],
      rows: [
        { col1: "Trade Creditors (Note 18)", col2: "PKR 42,850,200", col3: "PKR 38,120,000", status: "WP-AP-01 (Tied)" },
        { col1: "Accrued Liabilities (Note 19)", col2: "PKR 14,320,500", col3: "PKR 12,900,000", status: "WP-AL-02 (Tied)" },
        { col1: "Advances to Vendors (Note 12)", col2: "PKR 8,150,000", col3: "PKR 6,400,000", status: "WP-AV-03 (Tied)" },
      ],
      footer: "Formula-Linked Cells · Backed by Cross-Referenced Evidence",
    },
  },
];

export function Features() {
  const [activeStage, setActiveStage] = useState<StageKey>("ingest");
  const current = stages.find((s) => s.key === activeStage) || stages[0];

  return (
    <section
      id="features"
      className="relative scroll-mt-24 py-[100px] bg-canvas border-b border-hairline"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        {/* Header Block */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-primary">
              The VeriAudit Engine
            </span>
            <h2 className="font-sans mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
              Three Deterministic Stages. One Audit Engine.
            </h2>
            <p className="mx-auto mt-4 max-w-[600px] text-base sm:text-lg text-body font-normal leading-[1.6]">
              From raw unstructured vouchers to locked, formula-linked Schedule III working papers directly inside Microsoft Excel.
            </p>
          </Reveal>
        </div>

        {/* 3-Column Workflow Grid / Interactive Stage Selector */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {stages.map((stage, idx) => {
            const isSelected = activeStage === stage.key;
            return (
              <button
                key={stage.key}
                type="button"
                onClick={() => setActiveStage(stage.key)}
                className={`group relative flex flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 border ${
                  isSelected
                    ? "bg-surface-card border-primary/60 shadow-[0_8px_30px_rgba(33,115,70,0.15)] ring-2 ring-primary/25"
                    : "bg-surface-card/60 border-hairline hover:bg-surface-card hover:border-hairline-soft"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold uppercase tracking-[0.1em] rounded-full px-2.5 py-0.5 ${
                        isSelected
                          ? "bg-primary text-white"
                          : "bg-surface-soft text-muted group-hover:text-ink"
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                    <span className="font-mono text-[11px] text-muted-soft">
                      {idx < stages.length - 1 ? "Next: Stage 0" + (idx + 2) : "Final Output"}
                    </span>
                  </div>

                  <h3 className="mt-4 font-sans text-xl font-bold tracking-tight text-ink">
                    {stage.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-body font-normal leading-[1.6] line-clamp-2">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-hairline pt-3">
                  <span className="font-mono text-[11px] font-medium text-primary">
                    {stage.tag}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold transition-transform ${
                      isSelected ? "text-primary translate-x-1" : "text-muted group-hover:text-ink"
                    }`}
                  >
                    <span>Inspect</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Single Clean Visual Card for the "Engine" (Ingest -> Match -> Report) */}
        <Reveal delay={0.15} className="mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-hairline bg-surface-card p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
            {/* Top Engine Pipeline Tracker */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Cpu size={16} />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink">
                  Deterministic Pipeline Architecture
                </span>
              </div>

              {/* Progress Breadcrumbs: Ingest -> Match -> Report */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {stages.map((st, i) => (
                  <React.Fragment key={st.key}>
                    <button
                      type="button"
                      onClick={() => setActiveStage(st.key)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-bold transition-all ${
                        activeStage === st.key
                          ? "bg-primary text-white shadow-sm"
                          : "bg-surface-soft text-muted hover:text-ink"
                      }`}
                    >
                      <span>{st.step}</span>
                      <span className="hidden sm:inline">{st.shortTitle.split(" ")[0]}</span>
                    </button>
                    {i < stages.length - 1 && (
                      <span className="font-mono text-xs text-muted" aria-hidden="true">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Stage Body: Narrative on Left, High-Clarity Table Mockup on Right */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                {/* Left Column: Stage Detail */}
                <div className="lg:col-span-5">
                  <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-emerald-800 dark:text-emerald-300">
                    Stage {current.step} · {current.shortTitle}
                  </span>
                  <h3 className="mt-3 font-sans text-2xl sm:text-3xl font-bold leading-[1.2] tracking-[-0.02em] text-ink">
                    {current.headline}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-[1.6] text-body font-normal">
                    {current.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {current.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-primary"
                        />
                        <span className="text-body font-normal">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-3 py-1 font-mono text-[11px] text-muted">
                      <ShieldCheck size={13} className="text-primary" />
                      100% Deterministic Code
                    </span>
                  </div>
                </div>

                {/* Right Column: Excel Mockup for this stage */}
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-xl border border-hairline bg-white text-slate-900 shadow-xl dark:border-white/10">
                    {/* Ribbon Header */}
                    <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-2.5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-emerald-700 text-[9px] font-bold text-white">
                          X
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-700">
                          {current.mock.sheet}
                        </span>
                      </div>
                      <span className="rounded-full border border-emerald-300/60 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        {current.mock.badge}
                      </span>
                    </div>

                    {/* Table View */}
                    <div className="p-4">
                      <div className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        {current.mock.title}
                      </div>

                      <div className="overflow-hidden rounded border border-slate-200 text-[11px]">
                        <div className="grid grid-cols-12 gap-1 border-b border-slate-200 bg-slate-50 px-3 py-2 font-mono font-bold text-slate-600">
                          <div className="col-span-3 truncate">{current.mock.headers[0]}</div>
                          <div className="col-span-4 truncate">{current.mock.headers[1]}</div>
                          <div className="col-span-3 truncate">{current.mock.headers[2]}</div>
                          <div className="col-span-2 text-right truncate">{current.mock.headers[3]}</div>
                        </div>

                        {current.mock.rows.map((row, idx) => (
                          <div
                            key={row.col1}
                            className={`grid grid-cols-12 gap-1 items-center px-3 py-2 ${
                              idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                            } ${idx !== current.mock.rows.length - 1 ? "border-b border-slate-100" : ""}`}
                          >
                            <div className="col-span-3 font-mono font-medium text-slate-700 truncate">
                              {row.col1}
                            </div>
                            <div className="col-span-4 font-sans font-medium text-slate-900 truncate">
                              {row.col2}
                            </div>
                            <div className="col-span-3 font-mono text-slate-600 truncate">
                              {row.col3}
                            </div>
                            <div className="col-span-2 text-right">
                              <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-700">
                                <Check size={10} strokeWidth={3} />
                                <span className="truncate">{row.status}</span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 text-center font-mono text-[10px] text-slate-500">
                        {current.mock.footer}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}