import {
  Upload,
  Sparkles,
  ArrowLeftRight,
  ShieldAlert,
  FileSpreadsheet,
  Check,
} from "lucide-react";

const workflowSteps = [
  {
    step: "01",
    icon: Upload,
    title: "Import documents",
    description:
      "PDF, JPG, PNG or XLSX. Drop them in, tag with a document type — bank statement, invoice, WHT challan, other — and VeriAudit handles the rest.",
  },
  {
    step: "02",
    icon: Sparkles,
    title: "Extract structured data",
    description:
      "Two-stage pipeline: local Tesseract OCR for scanned pages, Groq LLM for typed fields. Bank statements and invoices parse into clean, audit-ready rows.",
  },
  {
    step: "03",
    icon: ArrowLeftRight,
    title: "Auto-match & reconcile",
    description:
      "Multi-tier scoring engine matching transactions across Exact (100%), WHT-adjusted (95%), fuzzy narrations, and 1:N / N:1 splits with manual override.",
  },
  {
    step: "04",
    icon: ShieldAlert,
    title: "Forensic anomaly detection",
    description:
      "7 automated forensic scanners: duplicate checks, Benford's Law distribution, round-number bias, Section 153 WHT rules, ATL non-filer status, and Z-scores.",
  },
  {
    step: "05",
    icon: FileSpreadsheet,
    title: "Working papers & memos",
    description:
      "In-Excel dynamic KPI dashboard, ISA-compliant Schedule III lead schedules, and executive exception memos ready for partner sign-off.",
  },
];

const featureGroups = [
  {
    num: "01",
    tag: "Document Extraction & Library",
    title: "DROP IN VOUCHERS. WE DO THE REST.",
    desc: "Ingest commercial bank statements (HBL, Meezan, MCB), multi-page vendor invoices, and withholding tax challans in PDF, JPG, PNG, or XLSX. Indexed straight into hidden audit worksheets.",
    features: [
      "Subprocess isolation with Poppler 200 DPI rendering",
      "Drag-and-drop batch queue with per-file status machine",
      "Zero cloud upload — OCR runs locally on your workstation",
      "Automatic temporary directory scrubbing after extraction",
    ],
    isDark: false,
  },
  {
    num: "02",
    tag: "Dual Extraction Engine",
    title: "TESSERACT 5.X OCR MEETS LLM PARSING.",
    desc: "Dual-pipeline intelligence: local Tesseract extracts text with bounded concurrency and 60-second hard timeouts, while Groq LLM parses typed fields, CPR numbers, NTNs, and sales tax splits.",
    features: [
      "Deterministic local OCR fallback on network timeouts",
      "FBR IRIS and 26AS-equivalent CPR/NTN validation",
      "Line item gross, net, and WHT deduction itemization",
      "Immutable extraction audit trail metadata",
    ],
    isDark: false,
  },
  {
    num: "03",
    tag: "Reconciliation & Auto-Match",
    title: "FOUR-TIER AUTO-MATCHING WITH TAX SETTLEMENT.",
    desc: "Reconcile thousands of transactions in seconds. Scores matches across Tier 1 (Exact 100%), Tier 2 (WHT Adjusted 95%), Tier 3 (Fuzzy Descriptions), and Tier 4 (Suggested Pairs), with 1:N and N:1 splits.",
    features: [
      "Section 153 withholding tax deduction arithmetic (Goods 4%, Services 8%)",
      "1:1, 1:N partial payments, and N:1 batch settlements",
      "Interactive side-by-side human-in-the-loop modal dialog",
      "Permanent Manual Link Log with non-repudiation timestamps",
    ],
    isDark: true, // Deep green highlight card creating LumenPath contrast rhythm!
  },
  {
    num: "04",
    tag: "Forensic Anomaly Detection",
    title: "7 AUTOMATED FORENSIC AUDIT SCANNERS.",
    desc: "Catch anomalies humans miss under tight audit deadlines: duplicate invoices, Benford's Law distribution, round-number cognitive bias, Section 153 non-compliance, ATL non-filer penalties, and Z-score outliers.",
    features: [
      "R-DUP-01 duplicate numbers, amounts, and dates",
      "R-BEN-02 Benford's Law first-digit non-conformity",
      "R-ATL-05 Tenth Schedule double-rate penalty detector",
      "R-OUT-07 statistical outlier detection (z > 2.5)",
    ],
    isDark: false,
  },
  {
    num: "05",
    tag: "Review Dashboard & Workpapers",
    title: "AUDIT-READY PAPERS BEFORE KICKOFF ENDS.",
    desc: "Live dynamic KPI cards written to your active workbook: Total Audit Exposure, Coverage %, Open Liability, and Risk Score. Exports ISA-compliant lead schedules and executive memos ready for partner sign-off.",
    features: [
      "In-Excel dynamic KPI dashboard with conditional formatting",
      "Executive Exception Memorandum formatted multi-page PDF export",
      "Landscape Workpaper Exporter with MATCH/HIGH status bars",
      "Cryptographic SHA-256 data fingerprinting and provenance",
    ],
    isDark: false,
  },
];

// Video path: Place your video in the public directory (e.g. /demo.mp4) or update this src path.
const VIDEO_SRC = "/demo.mp4";

export function Features() {
  return (
    <section id="workflow" className="bg-canvas border-b border-hairline py-section scroll-mt-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Section Header: Getting there, made easy */}
        <div className="mb-14 max-w-3xl">
          <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.2em] font-bold text-primary">
            Why VeriAudit
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink font-normal leading-[1.05] tracking-tight">
            getting there, made easy.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-body max-w-2xl">
            Five integrated modules that take your assurance engagement from messy client folders to an ISA-compliant working paper.
          </p>
        </div>

        {/* 5 columns summary divided by vertical hairlines (Recreated from screenshot) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 divide-y md:divide-y-0 md:gap-y-8 lg:divide-x divide-hairline border-y border-hairline py-md md:py-lg bg-surface-card/40 rounded-xl mb-16">
          {workflowSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className={`py-6 md:py-4 lg:py-2 ${
                  idx === 0
                    ? "lg:pl-4 lg:pr-6"
                    : idx === workflowSteps.length - 1
                    ? "lg:pl-6 lg:pr-4"
                    : "lg:px-6"
                } ${idx % 2 === 1 ? "md:pl-6" : ""}`}
              >
                {/* Icon Container matching the screenshot */}
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F2EC] dark:bg-emerald-950/50 border border-emerald-800/15 dark:border-emerald-500/20">
                  <Icon className="h-5 w-5 text-[#217346] dark:text-emerald-400" strokeWidth={1.8} aria-hidden="true" />
                </div>

                <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Step {step.step}
                </div>
                <h3 className="mb-2 text-base font-semibold text-ink tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Detailed 5 Group Feature Cards with LumenPath contrast rhythm */}
        <div className="space-y-6">
          {featureGroups.map((group) => (
            <div
              key={group.num}
              className={`rounded-2xl border p-6 sm:p-8 lg:p-10 transition-shadow duration-200 hover:shadow-lg ${
                group.isDark
                  ? "bg-[#163326] text-white border-white/10 shadow-xl"
                  : "bg-surface-card text-ink border-hairline shadow-sm"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center justify-center rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider ${
                        group.isDark
                          ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/30"
                          : "bg-green-tint text-primary border border-primary/20"
                      }`}
                    >
                      Group {group.num} · {group.tag}
                    </span>
                  </div>
                  <h3
                    className={`font-display mt-4 text-2xl sm:text-3xl font-normal tracking-tight leading-tight ${
                      group.isDark ? "text-white" : "text-ink"
                    }`}
                  >
                    {group.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm sm:text-base leading-relaxed ${
                      group.isDark ? "text-white/80" : "text-body"
                    }`}
                  >
                    {group.desc}
                  </p>
                </div>

                <div>
                  <h4
                    className={`text-xs font-mono font-bold uppercase tracking-[0.16em] mb-4 ${
                      group.isDark ? "text-emerald-300" : "text-muted"
                    }`}
                  >
                    Technical Specifications
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {group.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                          group.isDark ? "text-white/90" : "text-ink"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            group.isDark
                              ? "bg-emerald-400/20 text-emerald-300"
                              : "bg-green-tint text-primary"
                          }`}
                        >
                          <Check size={11} strokeWidth={3} />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Player Section with Windows title bar */}
        <div id="demo-video" className="mt-20 md:mt-28 scroll-mt-24">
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
      </div>
    </section>
  );
}