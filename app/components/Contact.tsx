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
    <section id="faq" className="bg-canvas border-b border-hairline py-[100px] scroll-mt-12">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20 xl:gap-28">
          {/* Left Column: Eyebrow FAQ + Display Heading + Book a Call */}
          <Reveal>
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.1em] text-primary">
              FAQ
            </p>
            <h2 className="font-sans mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
              Everything you need to know.
            </h2>
            <p className="mt-4 max-w-[600px] text-base sm:text-lg leading-[1.6] text-body font-normal">
              If you have more questions regarding audit methodologies, local OCR architecture, or firm licensing, the fastest next step is a 20-minute call with our audit engineering team.
            </p>
            <div className="mt-8">
              <a
                href="mailto:Veriaudit.com@gmail.com?subject=VeriAudit%20Product%20Inquiry%20%E2%80%94%20Book%20a%20Call"
                className="inline-flex items-center gap-2 rounded-full bg-[#14B8A6] px-8 py-3.5 text-sm font-bold text-[#042F2E] hover:bg-[#2DD4BF] shadow-[0_0_24px_rgba(20,184,166,0.45)] hover:shadow-[0_0_35px_rgba(20,184,166,0.65)] transition-all hover:scale-[1.03]"
              >
                <span>Book a call</span>
                <ArrowRight size={15} className="stroke-[2.5]" />
              </a>
            </div>
          </Reveal>

          {/* Right Column: Plus/Minus Accordion with 24px padding */}
          <Reveal delay={0.1}>
            <div className="divide-y divide-hairline rounded-2xl border border-hairline bg-surface-card/50">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div key={faq.q} className="transition-colors">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="flex w-full items-center justify-between p-6 text-left transition-colors duration-150 hover:text-primary group"
                      aria-expanded={isOpen}
                    >
                      <span className="pr-4 text-[18px] font-semibold leading-snug text-ink group-hover:text-primary transition-colors tracking-tight">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? "bg-[#14B8A6] text-[#042F2E] border-[#14B8A6]"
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
                          <p className="px-6 pb-6 text-[16px] leading-[1.6] text-body font-normal">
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
