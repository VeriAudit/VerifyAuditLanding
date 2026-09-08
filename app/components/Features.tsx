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
import { Reveal } from "./Reveal";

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

// 5 Group Cards with authentic audit copy, high-contrast typography, and rich spreadsheet mockups
const cards = [
  {
    bg: "#CDE3D5", // Soft sage / fresh mint
    text: "#143522",
    badgeBg: "rgba(20, 53, 34, 0.12)",
    label: "Step 01 · Ingestion & Evidence Vault",
    title: "Multi-Source Document Ingestion.",
    body: "Drop client bank statements, vendor tax invoices, withholding tax challans, and payroll summaries in PDF, JPG, PNG, or XLSX. Automatic 200 DPI subprocess OCR extracts data with zero cloud uploads.",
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
      footer: "Local Tesseract 5.x Subprocess · Zero Retention",
    },
  },
  {
    bg: "#E3DDD3", // Warm sandstone / editorial cream
    text: "#22201C",
    badgeBg: "rgba(34, 32, 28, 0.12)",
    label: "Step 02 · Dual-Engine Text & Data Extraction",
    title: "Local OCR & Structured Field Parsing.",
    body: "Two-stage verification pipeline: local Tesseract 5.x extracts raw tabular numbers within bounded 60s hard timeouts, while deterministic LLM parsing extracts validated NTNs, CPR numbers, gross amounts, and sales tax splits.",
    mock: {
      sheet: "PARSED_VOUCHERS.xlsx",
      title: "Extracted Voucher #INV-8842",
      badge: "Deterministic LLM",
      headers: ["Field Name", "Extracted Value", "FBR Tax Code", "Status"],
      rows: [
        { col1: "Vendor NTN / CPR", col2: "1428570-3 / CPR-994", col3: "Active Taxpayer", status: "Validated" },
        { col1: "Gross Bill Amount", col2: "PKR 1,250,000", col3: "Sales Tax Excluded", status: "Tied to GL" },
        { col1: "Sec 153 WHT (4%)", col2: "PKR 50,000", col3: "Govt Treasury", status: "Challan Tied" },
      ],
      footer: "Zero Hallucinations · Cryptographic Field Verification",
    },
  },
  {
    bg: "#163326", // Deep forest green — dark contrast rhythm
    text: "#FFFFFF",
    badgeBg: "rgba(255, 255, 255, 0.16)",
    label: "Step 03 · Automated Reconciliation Engine",
    title: "Multi-Tier Transaction Matching.",
    body: "Reconcile GL accounts against bank statements and vendor ledgers automatically. Supports 100% exact matching, Section 153 WHT-adjusted matching, fuzzy narration matches, and complex 1:N / N:1 settlement splits with immutable audit logs.",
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
    bg: "#E8DFD0", // Warm buff / regulatory parchment
    text: "#25211B",
    badgeBg: "rgba(37, 33, 27, 0.12)",
    label: "Step 04 · Forensic Anomaly Scanners",
    title: "Automated Fraud & Audit Heuristics.",
    body: "Seven deterministic scanners test 100% of transactions: Benford's Law distribution conformity (R-BEN-02), duplicate invoices, round numbers, split vouchers bypassing approval thresholds, and active taxpayer status verification.",
    mock: {
      sheet: "ANOMALY_SCANNER.xlsx",
      title: "Forensic Heuristic Battery",
      badge: "7 Tests Active",
      headers: ["Audit Rule ID", "Test Description", "Dataset Sample", "Verdict"],
      rows: [
        { col1: "R-BEN-02", col2: "Benford's Law 1st Digit", col3: "25,630 Ledger Entries", status: "98.4% Conformity" },
        { col1: "R-DUP-01", col2: "Duplicate Invoice Match", col3: "Vendor & Amount Pairs", status: "0 Duplicates Found" },
        { col1: "R-WHT-04", col2: "Section 153 Rate Check", col3: "Tax Challan Variance", status: "100% Compliant" },
      ],
      footer: "Complete Population Testing · 0 Sampling Risk",
    },
  },
  {
    bg: "#CCE4DD", // Soft analytical sea-glass / precision teal
    text: "#10332A",
    badgeBg: "rgba(16, 51, 42, 0.12)",
    label: "Step 05 · Excel Working Paper Output",
    title: "Statutory Workpapers Inside Excel.",
    body: "Export fully reconciled, formula-linked Schedule III lead schedules directly into your firm's standard Excel workbooks. Every exported cell contains an audit trail back to source vouchers, allowing partners to review and sign off with complete confidence.",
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

const VIDEO_SRC = "/demo.mp4";

export function Features() {
  const ref = React.useRef<HTMLElement>(null);
  const viewport = useViewportHeight();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const active = useTransform(scrollYProgress, [0, 1], [0, cards.length - 1]);
  const gap = 14;
  const E = Math.min(560, Math.max(420, viewport * 0.7));
  const C = 84;

  return (
    <>
      {/* Stacked Cards Section */}
      <section
        id="features"
        ref={ref}
        className="relative scroll-mt-24"
        style={{ height: `${cards.length * 100}vh`, background: "var(--canvas)" }}
      >
        <div className="pt-24 sm:pt-32">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
            <Reveal>
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-primary">
                End-to-End Assurance Workflow
              </span>
              <h2 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-tight text-ink">
                Five Capability Groups. One Continuous Audit Engine.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-body max-w-2xl font-medium">
                From raw unstructured vouchers to locked, formula-linked Schedule III working papers directly inside Microsoft Excel.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Sticky viewport container */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
          <div className="relative mx-auto h-[600px] w-full max-w-5xl px-4 sm:px-6">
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
          <Reveal>
            <div className="mb-8 max-w-2xl">
              <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.18em] font-bold text-primary">
                Product Walkthrough
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-ink font-normal leading-tight">
                See VeriAudit in action inside Excel.
              </h3>
              <p className="mt-2 text-base leading-relaxed text-body font-medium">
                Watch how automated OCR, multi-tier reconciliation, and forensic anomaly detection execute natively within the workbook task pane.
              </p>
            </div>
          </Reveal>

          {/* Windows-styled Window Frame */}
          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-xl border border-neutral-300 dark:border-neutral-700 bg-surface-card shadow-[0_24px_70px_-15px_rgba(0,0,0,0.25)]">
              {/* Windows Title Bar */}
              <div className="flex h-9 items-center justify-between border-b border-neutral-200 dark:border-neutral-800 bg-[#f3f3f3] dark:bg-[#202020] select-none">
                {/* Left: Excel icon + Title */}
                <div className="flex items-center gap-2.5 px-3">
                  <div className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#107c41] text-white font-bold text-[9px] shadow-sm">
                    X
                  </div>
                  <span className="text-xs font-sans text-neutral-700 dark:text-neutral-300 font-medium">
                    VeriAudit - Product Walkthrough.mp4 — Microsoft Excel
                  </span>
                </div>

                {/* Right: Windows caption buttons */}
                <div className="flex h-full items-stretch">
                  <button
                    type="button"
                    aria-label="Minimize"
                    className="inline-flex w-11 items-center justify-center text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    <svg width="10" height="1" viewBox="0 0 10 1" fill="currentColor">
                      <rect width="10" height="1" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    aria-label="Maximize"
                    className="inline-flex w-11 items-center justify-center text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="0.5" y="0.5" width="9" height="9" />
                    </svg>
                  </button>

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
          </Reveal>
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
  card: (typeof cards)[0];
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
  const titleScale = useTransform(progress, [0, 1], [0.85, 1]);
  const bodyOpacity = useTransform(progress, [0, 1], [0, 1]);
  const bodyY = useTransform(progress, [0, 1], [10, 0]);
  const bodyDisplay = useTransform(progress, (p) => (p > 0.02 ? "block" : "none"));
  const mockOpacity = useTransform(progress, [0, 1], [0, 1]);
  const mockX = useTransform(progress, [0, 1], [16, 0]);
  const mockScale = useTransform(progress, [0, 1], [0.94, 1]);
  const mockDisplay = useTransform(progress, (p) => (p > 0.02 ? "block" : "none"));

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 w-full max-w-5xl overflow-hidden rounded-[2rem] shadow-xl border border-black/10"
      style={{
        x: "-50%",
        y: yTop,
        height: h,
        background: card.bg,
        color: card.text,
        zIndex,
      }}
    >
      <div className="flex h-full w-full flex-col items-center justify-between p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-8">
        {/* Left side: narrative */}
        <div className="flex flex-1 flex-col items-center lg:items-start text-center lg:text-left">
          <span
            className="w-fit rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{
              background: card.badgeBg,
              color: card.text,
            }}
          >
            {card.label}
          </span>

          <motion.h3
            className="font-display mt-3 origin-center text-[clamp(24px,3.5vw,40px)] font-normal leading-[1.08] tracking-tight lg:origin-left"
            style={{ color: card.text, scale: titleScale }}
          >
            {card.title}
          </motion.h3>

          <motion.p
            className="mt-3.5 max-w-lg text-base sm:text-lg leading-relaxed font-medium"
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

        {/* Right side: High-Clarity Excel/Audit Table Mockup */}
        <motion.div
          className="flex-shrink-0 mt-4 lg:mt-0 w-full sm:w-[400px] lg:w-[460px]"
          style={{
            display: mockDisplay,
            opacity: mockOpacity,
            x: mockX,
            scale: mockScale,
          }}
        >
          <div className="overflow-hidden rounded-xl bg-white text-slate-900 shadow-2xl border border-black/15">
            {/* Sheet Ribbon Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3.5 py-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-emerald-700 text-white font-bold text-[9px]">
                  X
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-700">
                  {card.mock.sheet}
                </span>
              </div>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800 border border-emerald-300/60">
                {card.mock.badge}
              </span>
            </div>

            {/* Table Mockup */}
            <div className="p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2 font-mono">
                {card.mock.title}
              </div>

              <div className="overflow-hidden rounded border border-slate-200 text-[11px]">
                <div className="grid grid-cols-12 gap-1 bg-slate-50 px-2.5 py-1.5 font-mono font-bold text-slate-600 border-b border-slate-200">
                  <div className="col-span-3 truncate">{card.mock.headers[0]}</div>
                  <div className="col-span-4 truncate">{card.mock.headers[1]}</div>
                  <div className="col-span-3 truncate">{card.mock.headers[2]}</div>
                  <div className="col-span-2 text-right truncate">{card.mock.headers[3]}</div>
                </div>

                {card.mock.rows.map((row, idx) => (
                  <div
                    key={row.col1}
                    className={`grid grid-cols-12 gap-1 px-2.5 py-2 items-center ${
                      idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                    } ${idx !== card.mock.rows.length - 1 ? "border-b border-slate-100" : ""}`}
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
                      <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-700 border border-emerald-200">
                        <Check size={10} strokeWidth={3} />
                        <span className="truncate">{row.status}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-2 text-center font-mono text-[10px] text-slate-500">
                {card.mock.footer}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}