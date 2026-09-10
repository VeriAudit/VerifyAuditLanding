"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, FileCheck, Layers, AlertOctagon, CheckCircle2, BookmarkCheck } from "lucide-react";
import { Reveal } from "./Reveal";

type StandardItem = {
  code: string;
  title: string;
  description: string;
};

type CategoryGroup = {
  id: string;
  name: string;
  badge: string;
  items: StandardItem[];
};

const categories: CategoryGroup[] = [
  {
    id: "planning",
    name: "1. Planning & Risk Assessment",
    badge: "ISA 300 Series",
    items: [
      {
        code: "ISA 315/320",
        title: "Audit Planning Summary",
        description: "A deterministic fact-pack generated from the trial balance, replacing memory-based planning memos.",
      },
      {
        code: "ISA 320",
        title: "Materiality Assessment",
        description: "ICAP benchmark bands and three-step materiality calculation, locked before fieldwork commences.",
      },
      {
        code: "ISA 510",
        title: "Opening Balances Verification",
        description: "Automated verification against prior year's signed audit report and closing balance rolls.",
      },
    ],
  },
  {
    id: "fraud",
    name: "2. Fraud Detection & Journal Testing",
    badge: "ISA 200 Series",
    items: [
      {
        code: "ISA 230",
        title: "Audit Documentation & Trail",
        description: "Reproducible sampling, cryptographic seed logging, and tamper-evident audit trails on every cell.",
      },
      {
        code: "ISA 240",
        title: "Journal Entry Testing (JET)",
        description: "Detects last-minute manual journals, weekend postings, round-number vouchers, and related-party rings.",
      },
      {
        code: "ISA 530",
        title: "Statistical Audit Sampling",
        description: "Deterministic formula ceil(ICF × Pop / PM) with transparent sampling logic printed per workpaper.",
      },
    ],
  },
  {
    id: "substantive",
    name: "3. Substantive Testing & Third-Party Verification",
    badge: "ISA 500 Series",
    items: [
      {
        code: "ISA 501",
        title: "Inventory & Stock Valuation",
        description: "Closing stock tie-out from ledger, gross-profit trend analytics, and Type B nil classifications.",
      },
      {
        code: "ISA 501/505",
        title: "Borrowings & Financing Costs",
        description: "Lender-level balance reconciliation with an automated rate bridge directly to Finance Cost.",
      },
      {
        code: "ISA 505",
        title: "Cash & Bank Confirmations",
        description: "Every ledger ties to zero variance. Dormant accounts remain explicitly visible rather than omitted.",
      },
      {
        code: "ISA 505",
        title: "Trade Receivables & Ageing",
        description: "Dual ageing analysis, customer-wise reconciliations, and automatic flags for undated invoices.",
      },
      {
        code: "ISA 505/540",
        title: "Investments & Valuation",
        description: "Statutory Type A/B classification printed on page; subjective valuation judgment remains with auditor.",
      },
    ],
  },
  {
    id: "misstatements",
    name: "4. Misstatement Evaluation & Analytics",
    badge: "ISA 450 & 520",
    items: [
      {
        code: "ISA 450",
        title: "Evaluation of Misstatements",
        description: "Automated classification into Above-PM, Above-CIT, and Below-CIT thresholds baked into each finding.",
      },
      {
        code: "ISA 450",
        title: "Summary of Misstatements",
        description: "Every finding across every paper rolls up through a single formula chain against overall materiality.",
      },
      {
        code: "ISA 520",
        title: "Analytical Review Procedures",
        description: "Automated variance checks confirming whether financial line items that should correlate actually do.",
      },
      {
        code: "ISA 550",
        title: "Related Party Transactions",
        description: "Unregistered or undisclosed counterparty relationships flagged as immediate high findings.",
      },
    ],
  },
  {
    id: "reporting",
    name: "5. Opinion Formation & Quality Management",
    badge: "ISA 700 & ISQM 1",
    items: [
      {
        code: "ISA 570",
        title: "Going Concern Assessment",
        description: "16 statutory indicators evaluated; 8 prefilled automatically from Balance Sheet and Cash Flow trends.",
      },
      {
        code: "ISA 700",
        title: "Forming an Audit Opinion",
        description: "Seven-step UDIN-gated sign-off protocol. Unresolved findings exceeding Performance Materiality block opinion.",
      },
      {
        code: "ISA 220 · ISQM 1",
        title: "EQR Readiness & Quality Review",
        description: "Directly lists engagement quality review blockers rather than presenting vague green status lights.",
      },
    ],
  },
];

export function DeterministicCore() {
  return (
    <section id="standards" className="bg-[#163326] text-white py-24 sm:py-32 border-y border-white/10 scroll-mt-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header Block */}
        <div className="mb-16 max-w-3xl">
          <Reveal>
            <span className="mb-sm inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] font-bold text-emerald-300">
              <span className="h-px w-6 bg-emerald-400" aria-hidden="true" />
              Statutory Assurance Framework
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.05] tracking-tight">
              An LLM fine-tuned on ICAP and International Standards on Auditing.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/80 font-medium">
              Assurance is built on non-repudiation and reproducibility. VeriAudit eliminates LLM hallucinations by coupling deterministic statutory rules with 18 ISA standards organized across your complete engagement lifecycle.
            </p>
          </Reveal>
        </div>

        {/* Categorized Showcase (5 Distinct Functional Categories) */}
        <div className="space-y-12">
          {categories.map((cat, catIdx) => (
            <Reveal key={cat.id} delay={catIdx * 0.08}>
              <div className="rounded-2xl border border-white/15 bg-[#12281e] p-6 sm:p-8 shadow-xl">
                {/* Category Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-6">
                  <h3 className="font-display text-2xl font-normal text-white flex items-center gap-2">
                    <span>{cat.name}</span>
                  </h3>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-emerald-300 border border-emerald-500/30">
                    {cat.badge}
                  </span>
                </div>

                {/* Grid of Standard Cards in this Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {cat.items.map((item) => (
                    <div
                      key={item.code + item.title}
                      className="group rounded-xl border border-white/10 bg-[#152e22] p-5 transition-all duration-200 hover:border-emerald-400 hover:bg-[#1a3a2b] hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                          {item.code}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60 group-hover:bg-emerald-300" />
                      </div>
                      <h4 className="mt-2 font-display text-lg font-normal text-white group-hover:text-emerald-100 transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/70">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Technical Whitepaper CTA */}
        <Reveal delay={0.2}>
          <div className="mt-14 text-center">
            <a
              href="mailto:Veriaudit.com@gmail.com?subject=Deterministic%20Core%20Technical%20Whitepaper"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              <span>Request statutory whitepaper & ICAP rule execution specs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
