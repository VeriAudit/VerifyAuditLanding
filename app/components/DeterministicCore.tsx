import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Card = {
  code: string;
  title: string;
  description: string;
};

const cards: Card[] = [
  {
    code: "ISA 230",
    title: "Audit Documentation",
    description:
      "Reproducible sampling, seeded selection, full audit trail.",
  },
  {
    code: "ISA 240",
    title: "Journal Entry Testing",
    description:
      "Last-minute manuals, weekend posts, round numbers, RPT rings.",
  },
  {
    code: "ISA 315/320",
    title: "Audit Planning Summary",
    description:
      "A deterministic fact-pack from the trial balance, not a memory memo.",
  },
  {
    code: "ISA 320",
    title: "Materiality",
    description:
      "ICAP band, three-step memo, locked before fieldwork.",
  },
  {
    code: "ISA 450",
    title: "Evaluation of Misstatements",
    description:
      "Above-PM / Above-CIT / Below-CIT classification baked into every finding.",
  },
  {
    code: "ISA 450",
    title: "Misstatements Summary",
    description:
      "Every finding, every paper, one formula-chained rollup against materiality.",
  },
  {
    code: "ISA 501",
    title: "Inventory",
    description:
      "Closing stock from the ledger, gross-profit trend, honest Type B nil.",
  },
  {
    code: "ISA 501/505",
    title: "Borrowings",
    description:
      "Lender-level reconciliation, one rate bridge to Finance Cost, by construction.",
  },
  {
    code: "ISA 505",
    title: "Cash & Bank",
    description:
      "Every ledger ties to zero; dormant accounts stay visible, not dropped.",
  },
  {
    code: "ISA 505",
    title: "Trade Receivables",
    description:
      "Dual ageing, party-wise summary, undated bills flagged as exceptions.",
  },
  {
    code: "ISA 505/540",
    title: "Investments",
    description:
      "Type A/B decision printed on the page; valuation stays the auditor's call.",
  },
  {
    code: "ISA 510",
    title: "Opening Balances",
    description:
      "Verified against prior year's signed audit report.",
  },
  {
    code: "ISA 520",
    title: "Overall Analytical Review",
    description:
      "Checks whether statements that should move together, actually do.",
  },
  {
    code: "ISA 530",
    title: "Audit Sampling",
    description:
      "ceil(ICF × Pop / PM), formula shown, seed printed per WP.",
  },
  {
    code: "ISA 550",
    title: "Related Parties",
    description:
      "No register is itself a HIGH finding, never a free pass.",
  },
  {
    code: "ISA 570",
    title: "Going Concern",
    description:
      "16 indicators, 8 auto-prefilled from BS / P&L / Cash Flow.",
  },
  {
    code: "ISA 700",
    title: "Forming an Opinion",
    description:
      "Seven-step UDIN-gated sign-off. Findings above PM block opinion.",
  },
  {
    code: "ISA 220 · SQM 1",
    title: "EQR Readiness",
    description:
      "Names its blockers directly, not a vague red/green gate.",
  },
];

export function DeterministicCore() {
  return (
    <section id="deterministic-core" className="bg-canvas pb-section">
      <div className="mx-auto max-w-content px-md">
        {/* Header — two-column on md+, headline + supporting copy */}
        <div className="mb-xxl grid items-end gap-xl md:grid-cols-2">
          <div>
            <span className="mb-sm inline-flex items-center gap-xs font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <span className="h-px w-6 bg-primary" aria-hidden="true" />
              Patent pending · The Core
            </span>
            <h2 className="text-display-lg text-ink">
              An LLM fine-tuned on ICAP,{" "}
              <span className="font-display italic text-primary">
                chapter and verse.
              </span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-body md:text-lg">
            Audit is a profession built on reproducibility. Generative AI is
            built on the opposite. VeriAudit&apos;s patent-pending architecture
            removes the guesswork: zero hallucinations on financial
            classifications, 100% reproducible across runs, partners and
            reviewers, one answer per ledger, no drift, no re-classification,
            every time.
          </p>
        </div>

        {/* Standards grid — 3 cols × 6 rows */}
        <div className="overflow-hidden rounded-lg border border-hairline bg-surface-card">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:divide-x md:divide-y md:divide-hairline">
            {cards.map((c, i) => (
              <div
                key={`${c.code}-${c.title}-${i}`}
                className={`p-md md:p-lg ${
                  // inner-row borders on mobile, md:divide-x/divide-y handles the rest
                  i < cards.length - 1 ? "border-b border-hairline md:border-b-0" : ""
                } ${
                  // for 2-col mobile, every 2nd card needs a left hairline
                  i % 2 === 1 ? "sm:border-l sm:border-hairline md:border-l-0" : ""
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {c.code}
                </div>
                <h3 className="mt-xs font-display text-lg font-medium text-ink">
                  {c.title}
                </h3>
                <p className="mt-xs text-sm leading-relaxed text-body">
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-xl text-center">
          <Link
            href="#how-it-works"
            className="inline-flex items-center gap-xs text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Read how the deterministic core works
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
