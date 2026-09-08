import { Check, ArrowRight } from "lucide-react";

const tiers = [
  {
    label: "Solo / Boutique Practice",
    entities: "10",
    entitiesUnit: "audit entities",
    price: "₨ 30,000",
    priceUnit: "/ year",
    perEntity: "₨ 3,000 per entity",
    desc: "For independent audit practitioners managing up to 10 entities per year.",
    features: [
      "Full Microsoft Excel Add-in access",
      "Unlimited local Tesseract OCR",
      "Exact & WHT reconciliation",
      "All 7 forensic anomaly scanners",
      "Schedule III lead schedules",
    ],
    highlighted: false,
  },
  {
    label: "Growing Firm",
    entities: "25",
    entitiesUnit: "audit entities",
    price: "₨ 62,500",
    priceUnit: "/ year",
    perEntity: "₨ 2,500 per entity",
    desc: "Our most popular tier for expanding audit firms with multiple concurrent engagements.",
    features: [
      "Everything in Solo / Boutique",
      "Multi-user engagement sharing",
      "Fuzzy match & manual link logs",
      "Executive exception memos (PDF)",
      "Priority WhatsApp & phone support",
    ],
    highlighted: true, // Deep green highlight card!
  },
  {
    label: "Mid-size Practice",
    entities: "50",
    entitiesUnit: "audit entities",
    price: "₨ 1,12,500",
    priceUnit: "/ year",
    perEntity: "₨ 2,250 per entity",
    desc: "Designed for mid-market assurance practices handling complex groups and branch networks.",
    features: [
      "Everything in Growing Firm",
      "Custom tax rate & WHT rules",
      "Historical audit trail exports",
      "Custom lead schedule templates",
      "Dedicated onboarding manager",
    ],
    highlighted: false,
  },
  {
    label: "Multi-partner Firm",
    entities: "100",
    entitiesUnit: "audit entities",
    price: "₨ 2,10,000",
    priceUnit: "/ year",
    perEntity: "₨ 2,100 per entity",
    desc: "For large partnership firms requiring high entity volumes and firm-wide compliance controls.",
    features: [
      "Everything in Mid-size Practice",
      "Firm-wide volume pooled licensing",
      "Custom ERP integration assistance",
      "EQR sign-off compliance blocks",
      "Quarterly regulatory update packs",
    ],
    highlighted: false,
  },
];

const inclusions = [
  "Pay for the audit",
  "Unlimited storage",
  "Unlimited OCR",
  "Unlimited LLM",
  "Unlimited team members",
  "Zero data leaves your machine",
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-canvas border-b border-hairline py-section scroll-mt-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header: discover our products */}
        <div className="mb-14 max-w-3xl">
          <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.2em] font-bold text-primary">
            Plans & Licensing
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink font-normal leading-[1.05] tracking-tight">
            discover our products.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-body max-w-2xl">
            Audit is already complicated. We kept pricing simple: flat annual licensing with no per-seat games, unlimited users, and local execution.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {tiers.map((t) => (
            <div
              key={t.label}
              className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-200 ${
                t.highlighted
                  ? "bg-[#163326] text-white ring-2 ring-emerald-400 shadow-2xl xl:-translate-y-2"
                  : "bg-surface-card text-ink border border-hairline shadow-sm hover:shadow-md"
              }`}
            >
              {t.highlighted && (
                <span className="absolute -top-3 right-6 rounded-full bg-emerald-400 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#163326] shadow-sm">
                  Most Popular
                </span>
              )}

              <div>
                <div
                  className={`font-mono text-xs uppercase tracking-wider font-bold ${
                    t.highlighted ? "text-emerald-300" : "text-primary"
                  }`}
                >
                  {t.label}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span
                    className={`font-display text-4xl font-normal ${
                      t.highlighted ? "text-white" : "text-ink"
                    }`}
                  >
                    {t.price}
                  </span>
                  <span
                    className={`text-xs ${
                      t.highlighted ? "text-white/70" : "text-muted"
                    }`}
                  >
                    {t.priceUnit}
                  </span>
                </div>

                <div
                  className={`mt-1 font-mono text-[11px] ${
                    t.highlighted ? "text-emerald-300" : "text-muted"
                  }`}
                >
                  {t.entities} {t.entitiesUnit} · {t.perEntity}
                </div>

                <p
                  className={`mt-3 text-xs leading-relaxed ${
                    t.highlighted ? "text-white/80" : "text-body"
                  }`}
                >
                  {t.desc}
                </p>

                <div
                  className={`my-5 border-t ${
                    t.highlighted ? "border-white/15" : "border-hairline"
                  }`}
                />

                <ul className="space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs">
                      <Check
                        size={14}
                        className={`mt-0.5 shrink-0 ${
                          t.highlighted ? "text-emerald-400" : "text-primary"
                        }`}
                      />
                      <span
                        className={
                          t.highlighted ? "text-white/90" : "text-body"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-4">
                <a
                  href={`mailto:contact@veriaudit.com?subject=Inquiry%20for%20${encodeURIComponent(
                    t.label
                  )}`}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition-all ${
                    t.highlighted
                      ? "bg-emerald-400 text-[#163326] hover:bg-emerald-300 shadow-md"
                      : "bg-ink text-canvas hover:bg-primary shadow-sm"
                  }`}
                >
                  <span>Book a call</span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Inclusions — pill row */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
          {inclusions.map((label) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-card px-3.5 py-1.5 text-xs font-medium text-ink shadow-xs"
            >
              <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-6 text-center font-mono text-xs uppercase tracking-[0.16em] text-muted">
          <span>All features in every plan.</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Free trial covers your first entity audit.</span>
        </div>
      </div>
    </section>
  );
}
