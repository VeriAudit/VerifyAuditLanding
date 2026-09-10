"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp, Copy, Check, Mail, ShieldCheck } from "lucide-react";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "Veriaudit.com@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#10241b] text-white/80 py-16 sm:py-20 border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          {/* Left Column: Brand + Direct Actions */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-white hover:opacity-90 transition">
              <Image
                src="/assets/logo.png"
                alt="VeriAudit logo"
                width={32}
                height={32}
                className="h-8 w-auto object-contain brightness-110"
              />
              <span className="font-display text-2xl tracking-tight font-semibold">
                VeriAudit
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm sm:text-base leading-relaxed text-white/75 font-medium">
              Automated audit evidence, reconciliation, and ISA-compliant working papers inside Microsoft Excel. Auditors remain in full control.
            </p>

            {/* Premium Direct Email Display with Copy Icon + Book a Call CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 backdrop-blur-sm">
                <Mail className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="font-mono text-xs text-white/90 hover:text-emerald-300 transition-colors"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-white/60 hover:text-white hover:bg-white/15 transition-all"
                  aria-label="Copy email address"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check size={13} className="text-emerald-300" />
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
                {copied && (
                  <span className="text-[10px] font-mono font-semibold text-emerald-300 pr-1">
                    Copied!
                  </span>
                )}
              </div>

              <a
                href={`mailto:${email}?subject=VeriAudit%20Product%20Consultation%20%E2%80%94%20Book%20a%20Call`}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2 text-xs font-semibold text-[#163326] hover:bg-emerald-300 shadow-sm transition-all hover:scale-[1.02]"
              >
                <span>Book a call</span>
                <ArrowRight size={13} />
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-white/60">
              <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
              <span>Zero cloud data retention · 100% local OCR execution</span>
            </div>
          </div>

          {/* Right Column: 3 Actionable, Working Link Columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {/* Column 1: Page Navigation */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-emerald-300">
                Navigation
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                <li>
                  <Link href="#features" className="text-white/70 hover:text-white transition-colors">
                    5 Capability Groups
                  </Link>
                </li>
                <li>
                  <Link href="#source-to-opinion" className="text-white/70 hover:text-white transition-colors">
                    Source → Opinion Flow
                  </Link>
                </li>
                <li>
                  <Link href="#standards" className="text-white/70 hover:text-white transition-colors">
                    18-ISA Standards Matrix
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="text-white/70 hover:text-white transition-colors">
                    Annual Plans & Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#faq" className="text-white/70 hover:text-white transition-colors">
                    Audit Team FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Audit Resources & Inquiries */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-emerald-300">
                Audit Resources
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${email}?subject=Request%20Sample%20Excel%20Workbook%20(Schedule%20III)`}
                    className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Sample Workbook (XLSX)</span>
                    <span className="text-[10px] font-mono rounded bg-white/10 px-1.5 py-0.5 text-emerald-300">Request</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${email}?subject=Request%20ICAP%20Deterministic%20Methodology%20Memo`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    ICAP Methodology Memo
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${email}?subject=Local%20OCR%20Security%20Architecture%20Pack`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Security Architecture Pack
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${email}?subject=Pakistani%20WHT%20Section%20153%20Catalog%20Rules`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Section 153 WHT Catalog
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${email}?subject=Request%20FBR%20IRIS%20CPR%20Parser%20Spec`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    FBR IRIS CPR Specs
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Firm Consultation */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-emerald-300">
                Firm Consultation
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${email}?subject=Schedule%20Partner-Level%20Walkthrough`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Partner Walkthrough
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${email}?subject=Multi-Partner%20Firm%20Volume%20Licensing`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Volume Pooled Licensing
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${email}?subject=Office%20Add-in%20Deployment%20Support`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Add-in Manifest Setup
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${email}?subject=Custom%20Working%20Paper%20Template%20Integration`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Custom Working Papers
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Status & Back to Top */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <div className="flex flex-wrap items-center gap-3 text-center sm:text-left">
            <span>© {new Date().getFullYear()} VeriAudit. Built for Pakistani assurance practices.</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="font-mono text-white/40">Karachi · Lahore · Islamabad</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ExcelApi 1.3+ Verified
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-xs text-white/70 hover:bg-white/10 hover:text-white transition-all"
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}