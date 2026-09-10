"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

type FaqItem = {
  q: string;
  a: string;
};

const faqs: FaqItem[] = [
  {
    q: "Does VeriAudit send client financial data to public cloud servers?",
    a: "No. Document parsing and OCR extraction run 100% locally on your workstation using Tesseract 5.x in an isolated subprocess. For optional LLM parsing, only sanitized text fields are transmitted via encrypted API endpoints with zero data retention and zero training on your client data.",
  },
  {
    q: "How does VeriAudit integrate with Microsoft Excel?",
    a: "VeriAudit is a native Microsoft Office Add-in built on ExcelApi 1.3+. It resides directly inside your task pane on Excel for Windows and Excel 365, writing structured rows, reconciliation tables, and Schedule III lead schedules directly into your active workbook.",
  },
  {
    q: "Can it handle Pakistani withholding tax (Section 153) and ATL rules?",
    a: "Yes. VeriAudit includes a built-in deterministic statutory catalog for ITO 2001 Section 153 (Goods 4%, Services 8%, Provincial Sales Tax 16–18%), and automatically flags 100% penalty surcharges for Tenth Schedule Active Taxpayer List (ATL) non-filers.",
  },
  {
    q: "Which bank statements and invoice formats are supported?",
    a: "It natively parses commercial bank statements from HBL, Meezan, MCB, UBL, Bank Alfalah, and Standard Chartered, as well as vendor invoices in PDF, JPG, PNG, and XLSX formats, handling scanned documents with 200 DPI subprocess isolation.",
  },
  {
    q: "What automated forensic audit tests are included?",
    a: "Seven deterministic tests execute on 100% of the voucher population: duplicate invoice detection (R-DUP-01), Benford's Law first-digit distribution conformity (R-BEN-02), round-number cognitive bias (R-RND-03), Section 153 WHT rules (R-WHT-04), ATL non-filer status (R-ATL-05), timeline sanity checks (R-TIM-06), and statistical Z-score outliers.",
  },
  {
    q: "Does this replace our firm's existing working paper templates?",
    a: "No. VeriAudit acts as an accelerator, not an external black-box platform. It exports standard formula-linked schedules into your firm's existing Excel models, preserving your custom branding, review macros, and partner sign-off blocks.",
  },
  {
    q: "How long does onboarding and rollout take?",
    a: "Zero installation downtime. Simply load the add-in manifest into Microsoft 365 or sideload via Excel, and your audit team can begin ingesting vouchers, matching transactions, and generating Schedule III lead schedules within five minutes.",
  },
];

export function Contact() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((curr) => (curr === idx ? null : idx));
  };

  return (
    <section id="faq" className="bg-canvas border-b border-hairline py-28 sm:py-36 lg:py-44 scroll-mt-12">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20 xl:gap-28">
          {/* Left Column: Eyebrow FAQ + Display Heading + Book a Call */}
          <Reveal>
            <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              FAQ
            </p>
            <h2 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-ink">
              Everything you need to know.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-body font-medium">
              If you have more questions regarding audit methodologies, local OCR architecture, or firm licensing, the fastest next step is a 20-minute call with our audit engineering team.
            </p>
            <div className="mt-8">
              <a
                href="mailto:Veriaudit.com@gmail.com?subject=VeriAudit%20Product%20Inquiry%20%E2%80%94%20Book%20a%20Call"
                className="inline-flex items-center gap-2 rounded-full bg-[#163326] px-7 py-3 text-sm font-semibold text-white hover:bg-[#1f4735] shadow-md hover:shadow-lg transition-all hover:scale-[1.02]"
              >
                <span>Book a call</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>

          {/* Right Column: LumenPath Plus/Minus Accordion */}
          <Reveal delay={0.1}>
            <div className="border-t border-hairline">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div key={faq.q} className="border-b border-hairline">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="flex w-full items-center justify-between py-6 text-left transition-colors duration-150 hover:text-primary group"
                      aria-expanded={isOpen}
                    >
                      <span className="pr-4 text-lg sm:text-[20px] font-medium leading-snug text-ink group-hover:text-primary transition-colors">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? "bg-[#163326] text-white border-[#163326]"
                            : "border-hairline bg-surface-card text-ink group-hover:border-primary"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={15} strokeWidth={2.5} />
                        ) : (
                          <Plus size={15} strokeWidth={2.5} />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-6 text-sm sm:text-base leading-relaxed text-body font-medium">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
