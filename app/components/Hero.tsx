import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-canvas text-ink">
      {/* Decorative dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "20px 20px",
          color: "var(--ink)",
        }}
      />

      <div className="relative mx-auto max-w-content px-md pt-32 pb-section">
        <div className="grid items-start gap-xl lg:grid-cols-2">
          {/* Left column — editorial headline + CTAs */}
          <div className="max-w-xl">
            <span className="mb-md inline-flex items-center gap-xs rounded-pill bg-emerald-500/15 px-sm py-xxs text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              AI for Modern Auditors
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] text-ink font-normal leading-[1.05] tracking-tight">
              From Documents to Decisions.{" "}
              <span className="font-display italic text-primary">
                With statutory precision.
              </span>
            </h1>

            <p className="mt-lg max-w-lg text-base sm:text-lg leading-relaxed text-body">
              Veri Audit helps audit firms and finance teams review large volumes of financial data faster. It extracts information from invoices and documents, reconciles transactions, detects anomalies, applies audit rules, and integrates with Excel. Auditors remain in control by reviewing and verifying data.
            </p>

            <div className="mt-xl flex flex-wrap items-center gap-md">
              <a
                href="mailto:contact@veriaudit.com?subject=VeriAudit%20Demo%20Request"
                className="inline-flex h-11 items-center gap-xs justify-center rounded-full bg-ink px-6 text-sm font-semibold text-canvas hover:bg-primary shadow-md hover:shadow-lg transition-all"
              >
                Book a Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="#demo-video"
                className="inline-flex h-11 items-center justify-center gap-xs rounded-full border border-hairline bg-surface-card px-6 text-sm font-semibold text-ink hover:bg-surface-soft shadow-sm transition-all"
              >
                <Play className="h-4 w-4 text-primary" aria-hidden="true" />
                Watch Demo
              </Link>
            </div>
          </div>

          {/* Right column — product screenshot straight with deep shadow */}
          <div className="relative pt-4 lg:pt-0">
            <div className="overflow-hidden rounded-xl border border-hairline bg-surface-card p-1.5 shadow-[0_24px_80px_rgba(0,0,0,0.14)] ring-1 ring-black/5">
              <Image
                src="/hero.png"
                alt="VeriAudit running inside Microsoft Excel, showing the Validation Summary donut and Dashboard KPIs"
                width={1536}
                height={1024}
                priority
                className="h-auto w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
