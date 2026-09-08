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
    <section id="standards" className="bg-[#163326] text-white py-24 sm:py-32 border-y border-white/10 scroll-mt-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header — two-column on md+, headline + supporting copy */}
        <div className="mb-14 grid items-end gap-8 md:grid-cols-2">
          <div>
            <span className="mb-sm inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] font-bold text-emerald-300">
              <span className="h-px w-6 bg-emerald-400" aria-hidden="true" />
              Statutory Framework · The Deterministic Core
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.05] tracking-tight">
              An LLM fine-tuned on ICAP,{" "}
              <span className="font-display italic text-emerald-300">
                chapter and verse.
              </span>
            </h2>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-white/80">
            Assurance is a discipline built on non-repudiation and reproducibility. Generative AI is
            built on probability. VeriAudit&apos;s deterministic architecture
            removes the guesswork: zero hallucinations on financial
            classifications, 100% reproducible across partners and
            regulatory inspectors, with immutable audit logs every time.
          </p>
        </div>

        {/* Standards grid — 3 cols × 6 rows with alternating row backgrounds & hover border accent */}
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#12281e] shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 divide-y divide-white/10 md:divide-y-0">
            {cards.map((c, i) => {
              // Alternating subtle row tint (rows of 3)
              const rowIndex = Math.floor(i / 3);
              const isEvenRow = rowIndex % 2 === 0;

              return (
                <div
                  key={`${c.code}-${c.title}-${i}`}
                  className={`group relative p-6 transition-all duration-150 border-r border-b border-white/10 hover:border-l-4 hover:border-l-emerald-400 hover:bg-[#1a3d2b] cursor-default ${
                    isEvenRow ? "bg-[#142d22]" : "bg-[#10241b]"
                  }`}
                >
                  <div className="font-mono text-xs uppercase tracking-wider font-bold text-emerald-300">
                    {c.code}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-normal text-white group-hover:text-emerald-200 transition-colors">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/70">
                    {c.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="mailto:contact@veriaudit.com?subject=Deterministic%20Core%20Technical%20Whitepaper"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white transition-colors underline-offset-4 hover:underline"
          >
            <span>Request technical whitepaper & methodology memo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
