import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Sparkles,
  GitMerge,
  CheckCircle2,
  FileBarChart,
  FileSpreadsheet,
  Bot,
  ShieldCheck,
} from "lucide-react";
import { VeriAiBubble } from "./VeriAiBubble";

const steps = [
  {
    n: "1",
    title: "Import",
    body: "Bring in all your documents",
    icon: FileText,
    color: "text-sky-400",
  },
  {
    n: "2",
    title: "Extract",
    body: "AI reads and extracts data",
    icon: Sparkles,
    color: "text-violet-400",
  },
  {
    n: "3",
    title: "Match",
    body: "Reconcile with bank & ledgers",
    icon: GitMerge,
    color: "text-emerald-400",
  },
  {
    n: "4",
    title: "Validate",
    body: "Check rules, ties & anomalies",
    icon: CheckCircle2,
    color: "text-amber-400",
  },
  {
    n: "5",
    title: "Report",
    body: "Generate reports & dashboards",
    icon: FileBarChart,
    color: "text-rose-400",
  },
];

const ribbonTabs = [
  "File",
  "Home",
  "Insert",
  "Draw",
  "Page Layout",
  "Formulas",
  "Data",
  "Review",
  "View",
  "Veri Audit",
  "Help",
];

const ribbonIcons = [
  { label: "Report" },
  { label: "Invoice Matcher" },
  { label: "Bank Matcher" },
  { label: "Matching" },
  { label: "Validation" },
  { label: "Reports" },
  { label: "Dashboard" },
  { label: "Settings" },
  { label: "Help" },
];

const issues = [
  { id: "INV-2045", desc: "Duplicate Invoice", entity: "ABC Traders", status: "High" },
  { id: "INV-2163", desc: "Missing WHT", entity: "XYZ Corp", status: "High" },
  { id: "INV-2110", desc: "ATL Threshold Issue", entity: "LMN Pvt Ltd", status: "Medium" },
  { id: "INV-2133", desc: "Unusual Amount", entity: "PQR Associates", status: "Medium" },
  { id: "INV-2144", desc: "Incomplete Data", entity: "STU Pvt Ltd", status: "Low" },
];

const statusTone: Record<string, string> = {
  High: "bg-rose-100 text-rose-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-slate-100 text-slate-600",
};

const kpis = [
  { label: "Total Transactions", value: "25,630", delta: "100%", tone: "text-emerald-600" },
  { label: "Matched", value: "20,410", delta: "79.7%", tone: "text-emerald-600" },
  { label: "Unmatched", value: "3,980", delta: "15.5%", tone: "text-amber-600" },
  { label: "Advances", value: "1,240", delta: "4.8%", tone: "text-rose-500" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b1530] text-white">
      {/* Red wave at the very top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[180px] overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,0 L1440,0 L1440,80 C1200,160 960,30 720,70 C480,110 240,30 0,90 Z"
            fill="#cc3a4a"
          />
        </svg>
      </div>

      {/* Decorative dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative mx-auto max-w-content px-md pb-section pt-[140px]">
        <div className="grid items-start gap-xl lg:grid-cols-[1.05fr_0.55fr_1.4fr]">
          {/* Left column — editorial headline + CTAs */}
          <div className="max-w-xl">
            <span className="mb-md inline-flex items-center gap-xs rounded-pill bg-emerald-500/15 px-sm py-xxs text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              AI for Modern Auditors
            </span>

            <h1 className="text-display-xl text-white">
              From Documents to Decisions.{" "}
              <span className="font-display italic text-[#cc785c]">
                Automatically.
              </span>
            </h1>

            <p className="mt-lg max-w-md text-base leading-relaxed text-slate-300">
              Veri Audit automates data extraction, reconciliation, validation
              and reporting — so you can focus on what really matters.
            </p>

            <div className="mt-xl flex flex-wrap items-center gap-md">
              <Link
                href="#demo"
                className="inline-flex h-11 items-center gap-xs justify-center rounded-md bg-primary px-lg text-base font-medium text-on-primary hover:bg-primary-active"
              >
                Book a Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#features"
                className="inline-flex h-11 items-center justify-center rounded-md border border-white/20 bg-white/5 px-lg text-base font-medium text-white hover:bg-white/10"
              >
                Explore Features
              </Link>
            </div>

            {/* Bottom feature row */}
            <div className="mt-xl flex flex-wrap gap-lg">
              <div className="flex items-center gap-xs">
                <FileSpreadsheet className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-white">Excel-Native</div>
                  <div className="text-xs text-slate-400">Works inside Excel</div>
                </div>
              </div>
              <div className="flex items-center gap-xs">
                <Bot className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-white">AI-Powered</div>
                  <div className="text-xs text-slate-400">Built for auditors</div>
                </div>
              </div>
              <div className="flex items-center gap-xs">
                <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-white">Secure &amp; Private</div>
                  <div className="text-xs text-slate-400">Your data stays yours</div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle column — 5-step process */}
          <div className="relative hidden lg:block">
            <div className="flex flex-col gap-md pt-md">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.n}
                    className="flex items-start gap-md rounded-lg border border-white/10 bg-white/[0.03] p-md"
                  >
                    <div className={`shrink-0 ${s.color}`}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-xs">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                          {s.n}.
                        </span>
                        <span className="text-base font-semibold text-white">
                          {s.title}
                        </span>
                      </div>
                      <div className="text-sm text-slate-400">{s.body}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column — Excel product mockup */}
          <div className="relative">
            <div className="overflow-hidden rounded-xl bg-white text-slate-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]">
              {/* Window chrome — Excel-style title bar */}
              <div className="flex items-center gap-sm bg-[#217346] px-md py-xs text-white">
                {/* Microsoft Excel brand mark */}
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 text-white"
                  aria-label="Microsoft Excel"
                  role="img"
                >
                  {/* tilted green tile */}
                  <rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" />
                  {/* white "X" */}
                  <path
                    d="M5.5 5.5 L18.5 18.5 M18.5 5.5 L5.5 18.5"
                    stroke="#217346"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  {/* sheet grid */}
                  <rect x="7" y="9" width="10" height="6" fill="none" stroke="#217346" strokeWidth="0.8" />
                  <line x1="12" y1="9" x2="12" y2="15" stroke="#217346" strokeWidth="0.8" />
                </svg>
                {/* Workbook title */}
                <span className="text-xs font-semibold tracking-wide">
                  Microsoft Excel
                </span>

                <div className="ml-auto flex items-center gap-sm text-xs text-white/80">
                  {/* Search */}
                  <span className="hidden items-center gap-xs rounded-sm bg-white/15 px-sm py-xxs text-[11px] sm:inline-flex">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3 w-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3-3" />
                    </svg>
                    Search
                  </span>
                  {/* Account */}
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25 text-[10px] font-bold text-white"
                    aria-hidden="true"
                  >
                    M
                  </span>
                  {/* Window controls */}
                  <span className="flex items-center gap-md pl-sm">
                    <span aria-hidden="true">—</span>
                    <span aria-hidden="true">▢</span>
                    <span aria-hidden="true">✕</span>
                  </span>
                </div>
              </div>

              {/* Auto-save + formula bar strip */}
              <div className="flex items-center gap-sm border-b border-slate-200 bg-white px-md py-xxs text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-xxs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  AutoSave
                </span>
                <span className="text-slate-300">|</span>
                <span className="rounded-sm bg-slate-100 px-xs text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  A1
                </span>
                <span className="font-mono text-slate-400">fx</span>
                <span className="truncate text-slate-700">
                  =VLOOKUP(INVOICE_ID, MASTER!A:F, 6, FALSE)
                </span>
              </div>

              {/* Ribbon — tabs */}
              <div className="flex items-center gap-xs overflow-x-auto border-b border-slate-200 bg-slate-50 px-md py-xs text-xs font-medium text-slate-600">
                {ribbonTabs.map((t) => (
                  <span
                    key={t}
                    className={`whitespace-nowrap rounded px-xs py-xxs ${
                      t === "Veri Audit"
                        ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                        : "hover:text-slate-900"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Ribbon — icons */}
              <div className="flex items-start justify-start gap-md overflow-x-auto border-b border-slate-200 bg-white px-md py-sm">
                {ribbonIcons.map((it) => (
                  <div
                    key={it.label}
                    className="flex min-w-0 flex-col items-center gap-xxs"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-100 text-slate-500">
                      <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="max-w-[64px] truncate text-[10px] text-slate-600">
                      {it.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Body — Validation Summary + Dashboard */}
              <div className="grid grid-cols-1 gap-md p-md md:grid-cols-2">
                {/* Validation Summary */}
                <div className="rounded-md border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 px-md py-xs text-xs font-semibold text-slate-700">
                    Validation Summary
                  </div>
                  <div className="flex items-center gap-md p-md">
                    {/* Donut */}
                    <div className="relative h-20 w-20 shrink-0">
                      <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#e2e8f0"
                          strokeWidth="4"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#cc785c"
                          strokeWidth="4"
                          strokeDasharray="60 88"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#5db8a6"
                          strokeWidth="4"
                          strokeDasharray="22 88"
                          strokeDashoffset="-60"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-[9px] text-slate-500">Checked</span>
                        <span className="text-sm font-bold text-slate-900">25.6k</span>
                      </div>
                    </div>

                    {/* Counters */}
                    <div className="grid grid-cols-2 gap-x-md gap-y-xxs text-[11px]">
                      <div className="text-slate-500">Total Checked</div>
                      <div className="text-right font-semibold text-slate-900">25,630</div>
                      <div className="text-slate-500">Issues Found</div>
                      <div className="text-right font-semibold text-rose-500">
                        1,245 <span className="text-slate-400">(4.9%)</span>
                      </div>
                      <div className="text-slate-500">Checked</div>
                      <div className="text-right font-semibold text-emerald-600">24,385</div>
                    </div>
                  </div>

                  {/* Issues table */}
                  <div className="overflow-hidden border-t border-slate-200 text-[11px]">
                    <div className="grid grid-cols-12 gap-xs bg-slate-50 px-md py-xxs font-semibold uppercase tracking-wide text-slate-500">
                      <div className="col-span-3">All Issues</div>
                      <div className="col-span-4">Duplicates</div>
                      <div className="col-span-3">Missing WHT</div>
                      <div className="col-span-2 text-right">Status</div>
                    </div>
                    {issues.map((row) => (
                      <div
                        key={row.id}
                        className="grid grid-cols-12 gap-xs border-t border-slate-100 px-md py-xxs text-slate-700"
                      >
                        <div className="col-span-3 truncate font-mono text-slate-500">
                          {row.id}
                        </div>
                        <div className="col-span-4 truncate">{row.desc}</div>
                        <div className="col-span-3 truncate text-slate-500">
                          {row.entity}
                        </div>
                        <div className="col-span-2 text-right">
                          <span
                            className={`inline-block rounded-pill px-xs py-[1px] text-[10px] font-semibold ${statusTone[row.status]}`}
                          >
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dashboard */}
                <div className="rounded-md border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 px-md py-xs text-xs font-semibold text-slate-700">
                    Dashboard
                  </div>
                  <div className="grid grid-cols-2 gap-xs p-md">
                    {kpis.map((k) => (
                      <div
                        key={k.label}
                        className="rounded-md border border-slate-100 bg-slate-50/60 p-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase tracking-wide text-slate-500">
                            {k.label}
                          </span>
                          <FileBarChart
                            className="h-3 w-3 text-slate-400"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="mt-xxs text-base font-bold text-slate-900">
                          {k.value}
                        </div>
                        <div className={`text-[10px] font-medium ${k.tone}`}>
                          {k.delta}
                        </div>
                        {/* tiny bar */}
                        <div className="mt-xs h-1 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full ${
                              k.tone === "text-rose-500"
                                ? "bg-rose-400"
                                : k.tone === "text-amber-600"
                                ? "bg-amber-400"
                                : "bg-emerald-400"
                            }`}
                            style={{
                              width: `${parseFloat(k.delta)}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer bar */}
              <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-md py-xs text-[11px] text-slate-500">
                <span>Exception Report – May 2024</span>
                <button className="rounded-md border border-slate-200 bg-white px-sm py-xxs text-[11px] font-medium text-slate-700 hover:bg-slate-100">
                  Download PDF
                </button>
              </div>
            </div>

            {/* Chat bubble — bottom right (interactive) */}
            <VeriAiBubble />
          </div>
        </div>
      </div>
    </section>
  );
}
