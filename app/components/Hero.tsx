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

            <h1 className="text-display-xl text-ink">
              From Documents to Decisions.{" "}
              <span className="font-display italic text-[#217346]">
                Automatically.
              </span>
            </h1>

            <p className="mt-lg max-w-md text-base leading-relaxed text-body">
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
                href="#demo-video"
                className="inline-flex h-11 items-center justify-center gap-xs rounded-md border border-hairline bg-canvas px-lg text-base font-medium text-ink hover:bg-surface-soft"
              >
                <Play className="h-4 w-4 text-primary" aria-hidden="true" />
                Watch Demo
              </Link>
            </div>
          </div>

          {/* Right column — product screenshot */}
          <div className="relative">
            <Image
              src="/hero.png"
              alt="Veri Audit running inside Microsoft Excel, showing the Validation Summary donut and Dashboard KPIs"
              width={1536}
              height={1024}
              priority
              className="h-auto w-full rounded-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.18)] ring-1 ring-hairline"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
