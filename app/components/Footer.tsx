import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "#workflow" },
      { label: "Excel Add-in", href: "#demo-video" },
      { label: "Pricing & Plans", href: "#pricing" },
      { label: "Security Architecture", href: "#deterministic-core" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "Document OCR & Ingestion", href: "#workflow" },
      { label: "Reconciliation Engine", href: "#workflow" },
      { label: "Forensic Anomaly Rules", href: "#workflow" },
      { label: "Working Papers & Memos", href: "#workflow" },
    ],
  },
  {
    title: "Standards",
    links: [
      { label: "ISA 230 Documentation", href: "#deterministic-core" },
      { label: "ISA 240 Fraud Testing", href: "#deterministic-core" },
      { label: "ISA 315 / 320 Planning", href: "#deterministic-core" },
      { label: "Schedule III Lead Schedules", href: "#deterministic-core" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About VeriAudit", href: "#about" },
      { label: "FAQ", href: "#faq" },
      { label: "Book a Call", href: "mailto:contact@veriaudit.com?subject=VeriAudit%20Inquiry%20%E2%80%94%20Book%20a%20Call" },
      { label: "Privacy Policy", href: "#privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#163326] text-white/70 py-16 sm:py-20 lg:py-24 border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          {/* Left column: Brand + Tagline + Book a Call */}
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
            <p className="mt-4 max-w-sm text-base leading-relaxed text-white/70">
              Audit-ready evidence, automated reconciliation, and ISA-compliant working papers inside Microsoft Excel. Built for modern assurance teams.
            </p>
            <div className="mt-6">
              <a
                href="mailto:contact@veriaudit.com?subject=VeriAudit%20Inquiry%20%E2%80%94%20Book%20a%20Call"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#163326] hover:bg-emerald-300 shadow-md hover:shadow-lg transition-all"
              >
                <span>Book a call</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Right column: 4-col links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  {col.title}
                </h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 transition-colors duration-150 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} VeriAudit. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="#terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="#cookies" className="transition-colors hover:text-white">
              Cookies
            </Link>
            <span className="font-mono text-white/40">
              Karachi · Lahore · Islamabad
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}