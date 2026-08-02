const inputs = [
  { n: "01", label: "Ledger", detail: "Tally, Zoho, SAP, Excel" },
  { n: "02", label: "Banking", detail: "Bank statements · HBL, UBL, MCB" },
  { n: "03", label: "Tax Portals", detail: "FBR IRIS · 26AS-equivalent" },
  { n: "04", label: "Payroll", detail: "EOBI · Punjab ESSI · Sindh ESSI" },
  { n: "05", label: "Evidence", detail: "Vouchers · OCR · FBR e-invoices" },
];

const outputs = [
  { n: "01", label: "Financials", detail: "Schedule III · IFRS statements" },
  { n: "02", label: "Statutory", detail: "Companies Act 2017 · Auditor's Report" },
  { n: "03", label: "Tax", detail: "Wealth statement · Section 214" },
  { n: "04", label: "Review", detail: "Misstatement schedule · MRL" },
  { n: "05", label: "Opinion", detail: "Auditor's report · ISA 700" },
];

function SideColumn({
  heading,
  rows,
}: {
  heading: string;
  rows: { n: string; label: string; detail: string }[];
}) {
  return (
    <div>
      <div className="mb-sm font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        {heading}
      </div>
      <ul className="space-y-sm">
        {rows.map((r) => (
          <li
            key={r.n}
            className="rounded-md border border-hairline bg-canvas px-md py-sm"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {r.n} · {r.label}
            </div>
            <div className="mt-xxs font-display text-base text-ink">
              {r.detail}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SourceToOpinion() {
  return (
    <section id="source-to-opinion" className="bg-canvas pb-section">
      <div className="mx-auto max-w-content px-md">
        {/* Header */}
        <div className="mb-xxl max-w-2xl">
          <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Source → Opinion
          </span>
          <h2 className="text-display-lg text-ink">
            Every source in. The actual paper out.
          </h2>
          <p className="mt-md text-lg leading-relaxed text-body">
            Nothing re-keyed. The ledger, the bank, the tax portals and the
            vouchers feed one engine — and the working papers write themselves
            back out.
          </p>
        </div>

        {/* Diagram panel */}
        <div className="rounded-lg border border-hairline bg-surface-card">
          <div className="grid items-stretch gap-xl p-xl md:grid-cols-[1fr_auto_1fr]">
            {/* Left: inputs */}
            <SideColumn heading="What comes in" rows={inputs} />

            {/* Center: engine */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex h-44 w-44 items-center justify-center">
                {/* Orbit ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-dashed border-hairline"
                />
                {/* Inner engine disc */}
                <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-ink text-canvas shadow-[0_8px_30px_-10px_rgba(0,0,0,0.4)]">
                  <span className="font-display text-lg leading-tight">
                    VeriAudit
                  </span>
                  <span className="mt-xxs text-[10px] uppercase tracking-[0.18em] text-on-dark-soft">
                    engine
                  </span>
                </div>
                {/* Active dot on the orbit — auto-orbits the engine clockwise */}
                <span
                  aria-hidden="true"
                  className="animate-orbit absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500 ring-2 ring-surface-card"
                />
                {/* Keyframes for the orbit animation */}
                <style>{`
                  @keyframes orbit {
                    from { offset-distance: 0%;   offset-rotate: 0deg; }
                    to   { offset-distance: 100%; offset-rotate: 360deg; }
                  }
                  .animate-orbit {
                    offset-path: circle(80px at center);
                    offset-rotate: 0deg;
                    animation: orbit 8s linear infinite;
                  }
                  @media (prefers-reduced-motion: reduce) {
                    .animate-orbit { animation: none; offset-distance: 0%; }
                  }
                `}</style>
              </div>
              <div className="mt-md font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                One file · Fully traced
              </div>
            </div>

            {/* Right: outputs */}
            <SideColumn heading="The actual paper" rows={outputs} />
          </div>

          {/* Footer band */}
          <div className="flex flex-wrap items-center justify-between gap-sm border-t border-hairline bg-surface-card px-xl py-sm font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>
              <span className="text-ink">30+</span> working papers filed before
              the kickoff call ends.
            </span>
            <span>
              Fig. 03 · Source-to-Opinion · Live view
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
