"use client";

import { useState } from "react";
import { Mail, Copy, Check, ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "How does VeriAudit ensure client data confidentiality?",
    answer:
      "All document parsing and OCR extraction run locally on your machine. Client ledgers, bank records, and tax challans never leave your environment or get uploaded to public AI servers, ensuring full compliance with ICAP confidentiality standards.",
  },
  {
    question: "Which Pakistani bank statements and tax documents are supported?",
    answer:
      "VeriAudit is pre-configured to parse PDF statements from major Pakistani banks (HBL, Meezan Bank, UBL, MCB, Bank Alfalah, etc.), as well as FBR withholding tax challans (CPRs), sales tax invoices, and standard ERP trial balances.",
  },
  {
    question: "Does VeriAudit make autonomous audit decisions?",
    answer:
      "No. VeriAudit automates the time-consuming tasks—data extraction, transaction matching, and anomaly detection. Auditors remain in full control to review, verify, test, and approve every working paper.",
  },
  {
    question: "How does it integrate with Microsoft Excel?",
    answer:
      "VeriAudit operates directly inside Excel as a lightweight add-in. It writes structured, formula-linked rows straight into your active workbook without requiring external software or complex server installation.",
  },
  {
    question: "Can our firm customize audit rules and working paper templates?",
    answer:
      "Yes. Sampling thresholds, materiality calculations, tickmarks, and schedule layouts can be customized to match your firm's specific audit methodology and review standards.",
  },
];

export function Contact() {
  const tempEmail = "contact@veriaudit.com";
  const [copied, setCopied] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleCopy = () => {
    navigator.clipboard.writeText(tempEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFaq = (idx: number) => {
    setOpenIndex((curr) => (curr === idx ? null : idx));
  };

  return (
    <section id="contact" className="bg-canvas border-b border-hairline py-section scroll-mt-12">
      <div className="mx-auto max-w-content px-md">
        <div className="grid items-start gap-xl lg:grid-cols-[1fr_1.3fr]">
          {/* Left Column — Mail & Contact Info (Remains the same) */}
          <div>
            <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Contact & Support
            </span>
            <h2 className="text-display-lg text-ink">
              Have questions? We're here to help.
            </h2>
            <p className="mt-md text-lg leading-relaxed text-body">
              Explore answers to common questions about VeriAudit, or reach out to our team directly via email.
            </p>

            {/* Email Contact Card */}
            <div className="mt-xl rounded-lg border border-hairline bg-surface-card p-lg">
              <div className="flex items-center gap-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-canvas text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-[0.14em] text-muted">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${tempEmail}`}
                    className="text-base font-medium text-ink hover:text-primary transition"
                  >
                    {tempEmail}
                  </a>
                </div>
              </div>

              <div className="mt-md flex items-center gap-xs">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-xs rounded-md border border-hairline bg-canvas px-sm py-xxs text-xs font-medium text-body hover:bg-surface-soft hover:text-ink transition"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${tempEmail}`}
                  className="inline-flex items-center gap-xs rounded-md bg-primary px-sm py-xxs text-xs font-medium text-on-primary hover:bg-primary-active transition"
                >
                  Send Email
                </a>
              </div>

              <div className="mt-md pt-md border-t border-hairline flex items-center gap-xs text-xs text-muted">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                <span>We typically respond to auditor inquiries within 24 hours.</span>
              </div>
            </div>
          </div>

          {/* Right Column — Product FAQs (Replaces Send Message) */}
          <div>
            <div className="flex items-center gap-xs mb-md">
              <HelpCircle className="h-4 w-4 text-primary" />
              <h3 className="text-xl font-medium text-ink font-display">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-sm">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-lg border border-hairline bg-surface-card overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between gap-md p-md text-left hover:bg-surface-soft/60 transition"
                      aria-expanded={isOpen}
                    >
                      <span className="font-medium text-sm text-ink leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-md pb-md text-sm text-body leading-relaxed border-t border-hairline/60 bg-canvas/30 pt-sm">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
