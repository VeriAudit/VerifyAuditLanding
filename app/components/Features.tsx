import {
  Upload,
  Sparkles,
  ArrowLeftRight,
  ShieldAlert,
  FileSpreadsheet,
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

// Video path: Place your video in the public directory (e.g. /demo.mp4) or update this src path.
const VIDEO_SRC = "/demo.mp4";

export function Features() {
  return (
    <section id="product" className="bg-canvas border-b border-hairline py-section scroll-mt-12">
      <div className="mx-auto max-w-content px-md">
        {/* Section Header: Recreated from screenshot */}
        <div className="mb-xl md:mb-xxl max-w-3xl">
          <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.2em] text-muted">
            The workflow
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink font-normal leading-[1.15] tracking-tight">
            From raw financial data to verified audit papers, in five steps.
          </h2>
          <p className="mt-md text-base md:text-lg leading-relaxed text-body max-w-2xl">
            VeriAudit sits inside Excel. You import, it extracts, matches, validates, and reports.
          </p>
        </div>

        {/* 5 columns divided by vertical hairlines */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 divide-y md:divide-y-0 md:gap-y-8 lg:divide-x divide-hairline border-y border-hairline py-md md:py-lg">
          {workflowSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className={`py-6 md:py-4 lg:py-2 ${
                  idx === 0
                    ? "lg:pl-0 lg:pr-6"
                    : idx === workflowSteps.length - 1
                    ? "lg:pl-6 lg:pr-0"
                    : "lg:px-6"
                } ${idx % 2 === 1 ? "md:pl-6" : ""}`}
              >
                {/* Icon Container matching the screenshot */}
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef4ea] dark:bg-emerald-950/50 border border-emerald-800/15 dark:border-emerald-500/20">
                  <Icon className="h-5 w-5 text-[#217346] dark:text-emerald-400" strokeWidth={1.8} aria-hidden="true" />
                </div>

                <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Step {step.step}
                </div>
                <h3 className="mb-2 text-base font-semibold text-ink tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-body">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Video Player Section with Windows title bar */}
        <div id="demo-video" className="mt-20 md:mt-24 scroll-mt-24">
          <div className="mb-lg max-w-2xl">
            <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Product Walkthrough
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-ink font-normal">
              See VeriAudit in action inside Excel.
            </h3>
            <p className="mt-xs text-sm md:text-base leading-relaxed text-body">
              Watch how automated OCR, multi-tier reconciliation, and forensic anomaly detection run natively in your workbook.
            </p>
          </div>

          {/* Windows-styled Window Frame */}
          <div className="relative overflow-hidden rounded-lg border border-neutral-300 dark:border-neutral-700 bg-surface-card shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)]">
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
            <div className="flex items-center justify-between border-t border-neutral-200 dark:border-neutral-800 bg-[#f9f9f9] dark:bg-[#1a1a1a] px-3 py-1 text-[11px] font-sans text-neutral-500 dark:text-neutral-400">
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