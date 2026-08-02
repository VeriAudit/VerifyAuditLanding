import Link from "next/link";
import { ArrowRight, Bot, Check } from "lucide-react";

const tiers = [
  {
    label: "Solo / Small Practice",
    entities: "10",
    entitiesUnit: "entities",
    price: "₨ 30,000",
    priceUnit: "/ year",
    perEntity: "3,000 per entity",
    highlighted: false,
  },
  {
    label: "Growing Firm",
    entities: "25",
    entitiesUnit: "entities",
    price: "₨ 62,500",
    priceUnit: "/ year",
    perEntity: "2,500 per entity",
    highlighted: true,
  },
  {
    label: "Mid-size Practice",
    entities: "50",
    entitiesUnit: "entities",
    price: "₨ 1,12,500",
    priceUnit: "/ year",
    perEntity: "2,250 per entity",
    highlighted: false,
  },
  {
    label: "Multi-partner Firm",
    entities: "100",
    entitiesUnit: "entities",
    price: "₨ 2,10,000",
    priceUnit: "/ year",
    perEntity: "2,100 per entity",
    highlighted: false,
  },
];

const inclusions = [
  "Pay for the audit",
  "Unlimited storage",
  "Unlimited OCR",
  "Unlimited LLM",
  "Unlimited users",
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-canvas pb-section">
      <div className="mx-auto max-w-content px-md">
        {/* Header — two-column on md+, headline + supporting copy */}
        <div className="mb-xxl grid items-end gap-xl md:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="mb-sm inline-flex items-center gap-xs font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <span className="h-px w-6 bg-primary" aria-hidden="true" />
              Pricing
            </span>
            <h2 className="text-display-lg text-ink">
              Flat annual fee.{" "}
              <span className="font-display italic text-primary">
                No per-seat games.
              </span>
            </h2>
          </div>
          <div className="flex items-end justify-between gap-md md:flex-col md:items-end md:text-right">
            <p className="max-w-md text-base leading-relaxed text-body md:text-lg">
              Audit is already complicated. We kept the pricing simple: you pay
              for the audit, and everything the audit needs is uncapped.
            </p>
            {/* Mascot + See full pricing link */}
            <div className="flex shrink-0 items-center gap-sm">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary shadow-sm"
              >
                <Bot className="h-6 w-6" aria-hidden="true" />
              </span>
              <Link
                href="#full-pricing"
                className="inline-flex items-center gap-xxs text-sm font-medium text-ink underline-offset-4 hover:underline"
              >
                See full pricing
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Tier cards */}
        <div className="overflow-hidden rounded-lg border border-hairline bg-surface-card">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:divide-x md:divide-hairline">
            {tiers.map((t, i) => (
              <div
                key={t.label}
                className={`relative p-lg md:p-xl ${
                  i < tiers.length - 1 ? "border-b border-hairline md:border-b-0" : ""
                } ${
                  i % 2 === 1 ? "sm:border-l sm:border-hairline md:border-l-0" : ""
                }`}
              >
                {/* Top highlight bar for the recommended tier */}
                {t.highlighted && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-primary"
                  />
                )}

                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {t.label}
                </div>

                <div className="mt-md flex items-baseline gap-xs font-display text-ink">
                  <span className="text-5xl font-medium leading-none">
                    {t.entities}
                  </span>
                  <span className="text-base text-body">{t.entitiesUnit}</span>
                </div>

                <div className="mt-lg font-display text-2xl font-medium text-ink">
                  {t.price}{" "}
                  <span className="text-base font-normal text-body">
                    {t.priceUnit}
                  </span>
                </div>

                <div className="mt-xxs font-mono text-[11px] text-muted">
                  {t.perEntity}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inclusions — pill row */}
        <div className="mt-lg flex flex-wrap gap-sm">
          {inclusions.map((label) => (
            <span
              key={label}
              className="inline-flex items-center gap-xxs rounded-pill border border-hairline bg-canvas px-md py-xs text-sm text-ink"
            >
              <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-md flex flex-wrap items-center gap-md font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span>All features in every plan.</span>
          <span aria-hidden="true">·</span>
          <span>Free trial covers your first audit.</span>
        </div>
      </div>
    </section>
  );
}
