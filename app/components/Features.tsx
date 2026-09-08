"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Upload,
  Sparkles,
  ArrowLeftRight,
  ShieldAlert,
  FileSpreadsheet,
  Check,
  FileText,
  CheckCircle2,
  AlertCircle,
  Database,
} from "lucide-react";

function useViewportHeight() {
  const [h, setH] = React.useState(900);
  React.useEffect(() => {
    const update = () => setH(window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return h;
}

function stackY(a: number, i: number, n: number, E: number, C: number, gap: number) {
  const yActive = -((n - 1 - 2 * a) * (C + gap)) / 2;
  let offset = 0;
  if (i > a) {
    const k = i - a;
    offset = E / 2 + ((2 * k - 1) * C) / 2 + k * gap;
  } else if (i < a) {
    const k = a - i;
    offset = -(E / 2 + ((2 * k - 1) * C) / 2 + k * gap);
  }
  return yActive + offset;
}

// 5 Group Cards with 5 distinct, aesthetically unified colors matching the fintech/editorial palette
const cards = [
  {
    bg: "#CDE3D5", // Soft sage / fresh mint
    text: "#143522",
    badgeBg: "rgba(20, 53, 34, 0.12)",
    label: "Group 01 · Ingestion & Library",
    title: "DROP IN CLIENT VOUCHERS.",
    body: "Drop in commercial bank statements, invoices, and withholding tax challans in PDF, JPG, PNG, or XLSX. Automatic 200 DPI subprocess OCR with zero cloud upload.",
    mock: {
      title: "Document Ingestion Queue",
      badge: "Local OCR Running",
      rows: [
        { label: "HBL_Bank_Statement.pdf", status: "1,420 rows parsed", ok: true },
        { label: "Vendor_Invoices_Batch.pdf", status: "200 DPI OCR verified", ok: true },
        { label: "FBR_WHT_Challan_CPR.pdf", status: "Section 153 verified", ok: true },
      ],
      footer: "Zero cloud upload · Runs 100% locally",
    },
  },
  {
    bg: "#E3DDD3", // Warm sandstone / editorial cream
    text: "#22201C",
    badgeBg: "rgba(34, 32, 28, 0.12)",
    label: "Group 02 · Dual Extraction",
    title: "LOCAL OCR MEETS GROQ LLM.",
    body: "Two-stage pipeline: local Tesseract 5.x extracts text with bounded concurrency and 60s hard timeouts, while Groq LLM parses typed fields, CPR numbers, NTNs, and sales tax splits.",
    mock: {
      title: "Extracted Voucher #INV-8842",
      badge: "Tesseract 5.x + LLM",
      rows: [
        { label: "Vendor NTN / CPR", status: "1428570-3 (Valid)", ok: true },
        { label: "Gross Amount", status: "₨ 1,250,000", ok: true },
        { label: "Section 153 WHT (4%)", status: "₨ 50,000 deducted", ok: true },
      ],
      footer: "Deterministic field extraction · No hallucinations",
    },
  },
  {
    bg: "#163326", // Deep forest green — dark contrast rhythm
    text: "#FFFFFF",
    badgeBg: "rgba(255, 255, 255, 0.16)",
    label: "Group 03 · Reconciliation",
    title: "FOUR-TIER AUTO-MATCHING.",
    body: "Auto-matches records across Exact (100%), WHT-adjusted (95%), fuzzy narrations, and suggested pairs, with 1:N / N:1 splits and immutable timestamped link logs.",
    mock: {
      title: "Auto-Match Engine (GL vs Bank)",
      badge: "Tier 1: 100% Exact",
      rows: [
        { label: "Bank Tx #9940 ↔ Ledger #412", status: "₨ 1,200,000", ok: true },
        { label: "Statutory Tax Settlement", status: "WHT ₨ 50k accounted", ok: true },
        { label: "Variance Check", status: "₨ 0.00 difference", ok: true },
      ],
      footer: "1:1 & 1:N partial settlements supported",
    },
  },
  {
    bg: "#E8DFD0", // Warm buff / regulatory parchment
    text: "#25211B",
    badgeBg: "rgba(37, 33, 27, 0.12)",
    label: "Group 04 · Forensic Anomaly Rules",
    title: "7 FORENSIC AUDIT SCANNERS.",
    body: "Automated audit rules catch what human sampling misses: Benford's Law distribution (R-BEN-02), duplicate invoices, round numbers, Section 153 non-compliance, ATL non-filer double penalties, and Z-scores.",
    mock: {
      title: "Forensic Anomaly Scanner",
      badge: "7 Tests Executed",
      rows: [
        { label: "R-BEN-02 Benford's Law", status: "Conformity 98.6% (Pass)", ok: true },
        { label: "R-DUP-01 Duplicate Detection", status: "0 duplicates found", ok: true },
        { label: "R-ATL-05 Active Taxpayer List", status: "Active filer status", ok: true },
      ],
      footer: "Section 153 & Tenth Schedule compliance",
    },
  },
  {
    bg: "#CCE4DD", // Soft analytical sea-glass / precision teal
    text: "#10332A",
    badgeBg: "rgba(16, 51, 42, 0.12)",
    label: "Group 05 · Reporting & Workpapers",
    title: "AUDIT PAPERS INSIDE EXCEL.",
    body: "Dynamic in-Excel review dashboards, ISA-compliant Schedule III lead schedules, and executive exception memos ready for partner sign-off.",
    mock: {
      title: "Review Dashboard (Excel Task Pane)",
      badge: "ISA 700 Ready",
      rows: [
        { label: "Audit Ledger Coverage", status: "99.4% verified", ok: true },
        { label: "Total Exposure Identified", status: "₨ 420.5M checked", ok: true },
        { label: "Schedule III Lead Schedules", status: "Generated in workbook", ok: true },
      ],
      footer: "Cryptographic SHA-256 data fingerprint",
    },
  },
];

// Video path: Place your video in the public directory (e.g. /demo.mp4) or update this src path.
const VIDEO_SRC = "/demo.mp4";

export function Features() {
  const ref = React.useRef<HTMLElement>(null);
  const viewport = useViewportHeight();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const active = useTransform(scrollYProgress, [0, 1], [0, cards.length - 1]);
  const gap = 12;
  const E = Math.min(520, Math.max(380, viewport * 0.65));
  const C = 82;

  return (
    <>
      {/* Stacked Cards Section (LumenPath Getting There Made Easy) */}
      <section
        id="features"
        ref={ref}
        className="relative scroll-mt-24"
        style={{ height: `${cards.length * 100}vh`, background: "var(--canvas)" }}
      >
        <div className="pt-24 sm:pt-32">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-primary">
              Why VeriAudit
            </span>
            <h2 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl font-normal uppercase leading-[1.05] tracking-tight text-ink">
              getting there, made easy
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted max-w-xl">
              Five integrated capability groups that take your engagement from raw vouchers to locked, ISA-compliant working papers.
            </p>
          </div>
        </div>

        {/* Sticky viewport container */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
          <div className="relative mx-auto h-[560px] w-full max-w-4xl px-4 sm:px-6">
            {cards.map((card, i) => (
              <StackFeatureCard
                key={card.title}
                card={card}
                index={i}
                total={cards.length}
                active={active}
                E={E}
                C={C}
                gap={gap}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Windows Walkthrough Video Player Section */}
      <section id="demo-video" className="bg-canvas border-b border-hairline py-24 sm:py-32 scroll-mt-12">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.18em] font-bold text-primary">
              Product Walkthrough
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-ink font-normal leading-tight">
              See VeriAudit in action inside Excel.
            </h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-body">
              Watch how automated OCR, multi-tier reconciliation, and forensic anomaly detection run natively in your workbook.
            </p>
          </div>

          {/* Windows-styled Window Frame */}
          <div className="relative overflow-hidden rounded-lg border border-neutral-300 dark:border-neutral-700 bg-surface-card shadow-[0_24px_70px_-15px_rgba(0,0,0,0.25)]">
            {/* Windows Title Bar */}
            <div className="flex h-9 items-center justify-between border-b border-neutral-200 dark:border-neutral-800 bg-[#f3f3f3] dark:bg-[#202020] select-none">
              {/* Left: Excel icon + Title */}
              <div className="flex items-center gap-2.5 px-3">
                <div className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#107c41] text-white font-bold text-[9px] shadow-sm">
                  X
                </div>
                <span className="text-xs font-sans text-neutral-700 dark:text-neutral-300">
                  VeriAudit - Product Walkthrough.mp4 — Microsoft Excel
                </span>
              </div>

              {/* Right: Windows caption buttons (Minimize, Maximize, Close) */}
              <div className="flex h-full items-stretch">
                {/* Minimize */}
                <button
                  type="button"
                  aria-label="Minimize"
                  className="inline-flex w-11 items-center justify-center text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <svg width="10" height="1" viewBox="0 0 10 1" fill="currentColor">
                    <rect width="10" height="1" />
                  </svg>
                </button>

                {/* Maximize */}
                <button
                  type="button"
                  aria-label="Maximize"
                  className="inline-flex w-11 items-center justify-center text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="0.5" y="0.5" width="9" height="9" />
                  </svg>
                </button>

                {/* Close with native Windows red hover */}
                <button
                  type="button"
                  aria-label="Close"
                  className="inline-flex w-11 items-center justify-center text-neutral-600 dark:text-neutral-400 hover:bg-[#e81123] hover:text-white dark:hover:bg-[#e81123] dark:hover:text-white transition-colors"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.1">
                    <path d="M1 1L9 9M9 1L1 9" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Video Player Element */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <video
                src={VIDEO_SRC}
                controls
                poster="/hero.png"
                preload="metadata"
                className="h-full w-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Excel-style Status Bar at bottom */}
            <div className="flex items-center justify-between border-t border-neutral-200 dark:border-neutral-800 bg-[#f9f9f9] dark:bg-[#1a1a1a] px-3 py-1.5 text-[11px] font-sans text-neutral-500 dark:text-neutral-400">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Ready · Add-in Active (ExcelApi 1.3+)
              </span>
              <span>100% · 1080p HD</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function StackFeatureCard({
  card,
  index,
  total,
  active,
  E,
  C,
  gap,
}: {
  card: {
    bg: string;
    text: string;
    badgeBg: string;
    label: string;
    title: string;
    body: string;
    mock: {
      title: string;
      badge: string;
      rows: { label: string; status: string; ok: boolean }[];
      footer: string;
    };
  };
  index: number;
  total: number;
  active: any;
  E: number;
  C: number;
  gap: number;
}) {
  const yCenters = React.useMemo(
    () => [0, 1, 2, 3, 4].map((a) => stackY(a, index, total, E, C, gap)),
    [index, total, E, C, gap],
  );
  const hValues = React.useMemo(
    () => [0, 1, 2, 3, 4].map((a) => (a === index ? E : C)),
    [index, E, C],
  );

  const yCenter = useTransform(active, [0, 1, 2, 3, 4], yCenters);
  const h = useTransform(active, [0, 1, 2, 3, 4], hValues);
  const yTop = useTransform([yCenter, h], ([yc, hv]) => (yc as number) - (hv as number) / 2);

  const progress = useTransform(h, [C, E], [0, 1]);
  const zIndex = useTransform(active, (v: number) => total - Math.round(Math.abs(v - index)));
  const titleScale = useTransform(progress, [0, 1], [0.82, 1]);
  const bodyOpacity = useTransform(progress, [0, 1], [0, 1]);
  const bodyY = useTransform(progress, [0, 1], [10, 0]);
  const bodyDisplay = useTransform(progress, (p) => (p > 0.02 ? "block" : "none"));
  const mockOpacity = useTransform(progress, [0, 1], [0, 1]);
  const mockX = useTransform(progress, [0, 1], [16, 0]);
  const mockScale = useTransform(progress, [0, 1], [0.94, 1]);
  const mockDisplay = useTransform(progress, (p) => (p > 0.02 ? "block" : "none"));

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 w-full max-w-4xl overflow-hidden rounded-[2rem] shadow-md border border-black/5"
      style={{
        x: "-50%",
        y: yTop,
        height: h,
        background: card.bg,
        color: card.text,
        zIndex,
      }}
    >
      <div className="flex h-full w-full flex-col items-center justify-center p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        {/* Left side: narrative */}
        <div className="flex flex-1 flex-col items-center lg:items-start text-center lg:text-left">
          <span
            className="w-fit rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{
              background: card.badgeBg,
              color: card.text,
            }}
          >
            {card.label}
          </span>

          <motion.h3
            className="font-display mt-2 origin-center text-[clamp(24px,3.8vw,42px)] font-normal uppercase leading-[1.08] tracking-tight lg:origin-left"
            style={{ color: card.text, scale: titleScale }}
          >
            {card.title}
          </motion.h3>

          <motion.p
            className="mt-3 max-w-md text-sm sm:text-base leading-relaxed opacity-90"
            style={{
              display: bodyDisplay,
              opacity: bodyOpacity,
              y: bodyY,
              color: card.text,
            }}
          >
            {card.body}
          </motion.p>
        </div>

        {/* Right side: Mockup Card */}
        <motion.div
          className="flex-shrink-0 mt-4 lg:mt-0 w-full sm:w-[320px] lg:w-[360px]"
          style={{
            display: mockDisplay,
            opacity: mockOpacity,
            x: mockX,
            scale: mockScale,
          }}
        >
          <div className="overflow-hidden rounded-2xl bg-white/90 dark:bg-black/40 p-4 sm:p-5 shadow-lg backdrop-blur-sm border border-black/5 dark:border-white/10 text-ink dark:text-canvas">
            <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-muted">
                {card.mock.title}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                {card.mock.badge}
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {card.mock.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg bg-black/5 dark:bg-white/5 px-3 py-2 text-xs"
                >
                  <span className="font-medium text-ink/90 dark:text-canvas/90 truncate max-w-[180px]">
                    {row.label}
                  </span>
                  <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-medium shrink-0">
                    <Check size={12} strokeWidth={2.5} />
                    <span>{row.status}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3.5 pt-2.5 border-t border-black/5 dark:border-white/10 text-center font-mono text-[10px] uppercase tracking-wider text-muted">
              {card.mock.footer}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}