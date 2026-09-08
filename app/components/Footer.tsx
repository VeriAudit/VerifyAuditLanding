import Link from "next/link";
import Image from "next/image";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "#changelog" },
      { label: "Roadmap", href: "#roadmap" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
      { label: "Careers", href: "#careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Sample workbooks", href: "#samples" },
      { label: "Groq API", href: "#groq" },
      { label: "Tesseract", href: "#tesseract" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "#terms" },
      { label: "Privacy", href: "#privacy" },
      { label: "DPA", href: "#dpa" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-surface-dark text-on-dark-soft">
      <div className="mx-auto max-w-content px-md py-xxl">
        {/* Brand row */}
        <div className="mb-xxl flex items-center gap-xs text-on-dark">
          <Image
            src="/assets/logo.png"
            alt="VeriAudit logo"
            width={24}
            height={24}
            className="h-6 w-auto object-contain"
          />
          <span className="font-display text-xl tracking-tight">VeriAudit</span>
        </div>

        {/* 4-col link grid */}
        <div className="grid gap-xl sm:grid-cols-2 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-md text-xs font-medium uppercase tracking-[0.12em] text-on-dark-soft">
                {col.title}
              </h3>
              <ul className="space-y-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-on-dark-soft hover:text-on-dark"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-xxl flex flex-col items-start justify-between gap-sm border-t border-on-dark-soft/15 pt-lg text-xs text-on-dark-soft sm:flex-row sm:items-center">
          <span>© 2026 VeriAudit. All rights reserved.</span>
          <span className="font-mono">
            Built for Pakistani audit teams · Karachi · Lahore · Islamabad
          </span>
        </div>
      </div>
    </footer>
  );
}