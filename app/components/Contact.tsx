"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "Does VeriAudit send client financial data to public cloud servers?",
    answer:
      "No. Document parsing and OCR extraction run locally on your workstation using Tesseract 5.x. For optional LLM parsing, only sanitized text fields are processed via encrypted API calls, and no client financial data is ever retained or used for model training.",
  },
  {
    question: "How does VeriAudit integrate with Microsoft Excel?",
    answer:
      "VeriAudit is a native Microsoft Office Web Add-in built on ExcelApi 1.3+. It sits directly in your task pane on Excel for Windows and Excel 365, writing structured rows, reconciliation tables, and lead schedules directly into your active workbook.",
  },
  {
    question: "Can it handle Pakistani withholding tax (Section 153) and ATL rules?",
    answer:
      "Yes. VeriAudit includes deterministic statutory rules under ITO 2001 Section 153 (Goods 4%, Services 8%, Provincial Sales Tax 16–18%), and automatically flags 100% penalties for Tenth Schedule Active Taxpayer List (ATL) non-filers.",
  },
  {
    question: "Which bank statements and invoice formats are supported?",
    answer:
      "It natively parses commercial bank statements (HBL, Meezan, MCB, UBL, Alfalah, Standard Chartered) and vendor invoices in PDF, JPG, PNG, and XLSX formats, handling multi-page scanned documents with 200 DPI subprocess isolation.",
  },
  {
    question: "What automated forensic audit tests are included?",
    answer:
      "7 automated forensic scanners: duplicate invoice detection (R-DUP-01), Benford's Law first-digit distribution (R-BEN-02), round-number cognitive bias (R-RND-03), Section 153 WHT rules (R-WHT-04), ATL non-filer status (R-ATL-05), timeline sanity checks (R-TIM-06), and statistical Z-score outliers (z > 2.5).",
  },
  {
    question: "How long does onboarding and rollout take?",
    answer:
      "Zero installation downtime. Simply load the add-in manifest in Excel, and your team can begin ingesting vouchers, matching transactions, and generating Schedule III working papers within five minutes.",
  },
];

export function Contact() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((curr) => (curr === idx ? null : idx));
  };

  return (
    <section id="faq" className="bg-canvas border-b border-hairline py-24 sm:py-32 scroll-mt-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-20">
          {/* Left Column: FAQ header only + Book a Call */}
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-primary">
              FAQ
            </span>
            <h2 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-tight text-ink">
              Everything you need to know.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
              If you have more questions about audit methodologies, firm deployments, or custom tax catalogs, the fastest next step is a 20-minute call with our audit engineering team.
            </p>
            <div className="mt-8">
              <a
                href="mailto:contact@veriaudit.com?subject=VeriAudit%20Inquiry%20%E2%80%94%20Book%20a%20Call"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-canvas hover:bg-primary shadow-md hover:shadow-lg transition-all"
              >
                <span>Book a call</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="divide-y divide-hairline">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium text-base sm:text-lg text-ink group-hover:text-primary transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-surface-soft text-muted group-hover:text-ink transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-green-tint text-primary" : ""
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-3 pr-8 text-sm sm:text-base text-body leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
