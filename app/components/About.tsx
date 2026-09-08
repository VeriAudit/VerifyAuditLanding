import { FileSearch, CheckCircle2, AlertTriangle, FileSpreadsheet, UserCheck } from "lucide-react";

export function About() {
  return (
    <section id="about" className="bg-canvas border-b border-hairline">
      <div className="mx-auto max-w-content px-md py-section">
        <div className="grid items-start gap-xl lg:grid-cols-[1.2fr_1fr]">
          {/* Left Column — Core Narrative */}
          <div>
            <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.18em] text-muted">
              About VeriAudit
            </span>
            <h2 className="text-display-lg text-ink">
              Veri Audit helps audit firms and finance teams review large volumes of financial data faster.
            </h2>
            <p className="mt-lg text-lg leading-relaxed text-body">
              It extracts information from invoices and documents, reconciles transactions, detects anomalies, applies audit rules, and integrates with Excel. Auditors remain in control by reviewing and verifying data.
            </p>
          </div>

          {/* Right Column — 4 Value Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div className="rounded-lg border border-hairline bg-surface-card p-md">
              <div className="mb-sm inline-flex h-9 w-9 items-center justify-center rounded-md bg-canvas text-primary">
                <FileSearch className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-medium text-ink">
                Extracts from Documents
              </h3>
              <p className="mt-xs text-sm text-body leading-relaxed">
                Pulls structured fields from invoices, receipts, and challans without manual data entry.
              </p>
            </div>

            <div className="rounded-lg border border-hairline bg-surface-card p-md">
              <div className="mb-sm inline-flex h-9 w-9 items-center justify-center rounded-md bg-canvas text-primary">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-medium text-ink">
                Reconciles Transactions
              </h3>
              <p className="mt-xs text-sm text-body leading-relaxed">
                Matches bank statements and sub-ledgers against primary accounts in seconds.
              </p>
            </div>

            <div className="rounded-lg border border-hairline bg-surface-card p-md">
              <div className="mb-sm inline-flex h-9 w-9 items-center justify-center rounded-md bg-canvas text-primary">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-medium text-ink">
                Detects Anomalies
              </h3>
              <p className="mt-xs text-sm text-body leading-relaxed">
                Applies deterministic audit rules to flag misstatements, timing gaps, and variances.
              </p>
            </div>

            <div className="rounded-lg border border-hairline bg-surface-card p-md">
              <div className="mb-sm inline-flex h-9 w-9 items-center justify-center rounded-md bg-canvas text-primary">
                <UserCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-medium text-ink">
                Auditors in Control
              </h3>
              <p className="mt-xs text-sm text-body leading-relaxed">
                Seamless Excel integration where every figure is reviewed, verified, and signed off by you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
