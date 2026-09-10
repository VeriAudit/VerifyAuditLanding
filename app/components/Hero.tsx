"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

export function Hero() {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Autoplay when in view, pause when scrolled past or above it
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-canvas text-ink pt-32 pb-[100px] sm:pt-36 sm:pb-[100px]">
      {/* Subtle background radial dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "24px 24px",
          color: "var(--ink)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Top Centered Editorial Header Block */}
        <div className="mx-auto max-w-5xl text-center">
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-emerald-800 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span>Assurance Technology for Modern Auditors</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-sans text-5xl sm:text-6xl md:text-7xl lg:text-[88px] xl:text-[94px] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink">
              Financial Audit Assurance. Engineered for Microsoft Excel.
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mx-auto mt-6 max-w-[600px] text-base sm:text-lg md:text-xl leading-[1.6] text-body font-normal">
              Veri Audit helps audit firms and finance teams review large volumes of financial data faster. It extracts information from invoices and documents, reconciles transactions, detects anomalies, applies audit rules, and integrates with Excel. Auditors remain in control by reviewing and verifying data.
            </p>
          </Reveal>

          {/* Action CTA with High-Contrast Distinct Accent Color (#14B8A6 Teal) */}
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:Veriaudit.com@gmail.com?subject=VeriAudit%20Product%20Walkthrough%20Request"
                className="inline-flex h-12 items-center gap-2 justify-center rounded-full bg-[#14B8A6] px-8 text-sm font-bold text-[#042F2E] hover:bg-[#2DD4BF] shadow-[0_0_25px_rgba(20,184,166,0.45)] hover:shadow-[0_0_35px_rgba(20,184,166,0.65)] transition-all hover:scale-[1.03]"
              >
                <span>Book a Call</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Trust proof bar */}
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Zero Cloud Uploads · 100% Local OCR
              </span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Active FBR IRIS CPR & Section 153 Math
              </span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Native Office JS Excel Add-in
              </span>
            </div>
          </Reveal>
        </div>

        {/* Clean Video Showcase — Just the video, auto-pauses when scrolled past or above */}
        <Reveal delay={0.3} className="mt-12 sm:mt-16">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-hairline bg-black shadow-[0_36px_100px_-20px_rgba(22,51,38,0.25)] ring-1 ring-black/10">
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <video
                ref={videoRef}
                src="/demo.mp4"
                loop
                muted
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
