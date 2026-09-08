import { ArrowRight, Database, Cpu, FileCheck } from "lucide-react";

const inputs = [
  { n: "01", label: "Ledger", detail: "Tally, Zoho, SAP, Oracle & Excel" },
  { n: "02", label: "Banking", detail: "Bank statements · HBL, UBL, MCB, Meezan" },
  { n: "03", label: "Tax Portals", detail: "FBR IRIS CPRs · 26AS-equivalent data" },
  { n: "04", label: "Payroll", detail: "EOBI · Punjab ESSI · Sindh ESSI" },
  { n: "05", label: "Evidence", detail: "Scanned vouchers · Local OCR · Invoices" },
];

const engineSteps = [
  "Subprocess OCR & extraction",
  "Statutory WHT & Section 153 math",
  "7 forensic anomaly scanners",
  "Immutable audit trail indexing",
];

const outputs = [
  { n: "01", label: "Financials", detail: "Schedule III · IFRS compliant tables" },
  { n: "02", label: "Statutory", detail: "Companies Act 2017 · Working papers" },
  { n: "03", label: "Tax Reconciliation", detail: "Section 214 & wealth reconciliation" },
  { n: "04", label: "Misstatements", detail: "ISA 450 schedule & summary ledger" },
  { n: "05", label: "Opinion", detail: "ISA 700 report & sign-off blocks" },
];

export function SourceToOpinion() {
  return (
    <section id="source-to-opinion" className="bg-canvas border-b border-hairline py-section scroll-mt-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.2em] font-bold text-primary">
            Source → Opinion Flow
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink font-normal leading-[1.05] tracking-tight">
            Every source in. The actual paper out.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-body max-w-2xl">
            Nothing re-keyed. The ledger, the bank, the tax portals and the vouchers feed one deterministic engine — and the working papers write themselves directly into Excel.
          </p>
        </div>

        {/* Pipeline Panel */}
        <div className="rounded-2xl border border-hairline bg-surface-card p-6 sm:p-8 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-10 items-center">
            {/* Left: inputs */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Database className="h-4 w-4 text-primary" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-muted">
                  What comes in · Raw Sources
                </span>
              </div>
              <ul className="space-y-3">
                {inputs.map((r) => (
                  <li
                    key={r.n}
                    className="group rounded-xl border border-hairline bg-canvas p-4 transition-all duration-150 hover:border-primary hover:shadow-xs"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-primary transition-colors">
                      {r.n} · {r.label}
                    </div>
                    <div className="mt-1 font-sans text-sm font-medium text-ink">
                      {r.detail}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Center: Engine Processing Pipeline */}
            <div className="flex flex-col items-center justify-center py-6 lg:py-0 px-2 lg:px-6">
              {/* Connecting Flow Indicator */}
              <div className="hidden lg:flex flex-col items-center justify-center relative my-2">
                <div className="h-12 w-0.5 bg-gradient-to-b from-transparent via-primary to-primary" />
              </div>

              <div className="w-full max-w-xs rounded-2xl border-2 border-primary/30 bg-green-tint/40 p-6 shadow-md text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#163326] text-white shadow-sm mb-3">
                  <Cpu className="h-6 w-6 text-emerald-300" />
                </div>
                <div className="font-display text-2xl font-normal text-ink">
                  VeriAudit
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary font-bold mt-0.5">
                  Deterministic Core
                </div>

                <div className="my-4 border-t border-primary/20" />

                <div className="space-y-2 text-left">
                  {engineSteps.map((step, idx) => (
                    <div key={step} className="flex items-center gap-2 text-xs text-body">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 animate-pulse" />
                      <span className="font-sans text-[11px] font-medium">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hidden lg:flex flex-col items-center justify-center relative my-2">
                <div className="h-12 w-0.5 bg-gradient-to-b from-primary via-primary to-transparent" />
              </div>
            </div>

            {/* Right: outputs */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FileCheck className="h-4 w-4 text-primary" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-muted">
                  The actual paper · ISA Working Papers
                </span>
              </div>
              <ul className="space-y-3">
                {outputs.map((r) => (
                  <li
                    key={r.n}
                    className="group rounded-xl border border-hairline bg-canvas p-4 transition-all duration-150 hover:border-emerald-600 hover:shadow-xs"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-primary transition-colors">
                      {r.n} · {r.label}
                    </div>
                    <div className="mt-1 font-sans text-sm font-medium text-ink">
                      {r.detail}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer band */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <span className="text-body font-medium">
              <span className="text-ink font-bold">30+</span> working papers generated before the kickoff call concludes.
            </span>
            <span className="text-muted">
              Fig. 02 · Source-to-Opinion Traceability
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
