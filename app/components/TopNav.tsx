"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Standards", href: "#standards" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function TopNav() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      // Activate blurred backdrop when scrolling past the top hero banner
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none transition-all duration-300">
      <nav
        className={`pointer-events-auto flex h-14 w-full max-w-4xl items-center justify-between rounded-full px-4 sm:px-6 transition-all duration-300 ${
          scrolled
            ? "border border-hairline/80 bg-canvas/85 backdrop-blur-[12px] shadow-[0_12px_36px_-6px_rgba(0,0,0,0.14)]"
            : "border border-transparent bg-canvas/40 backdrop-blur-sm shadow-none"
        }`}
      >
        {/* Brand: logo image + wordmark */}
        <Link href="/" className="flex items-center gap-2 text-ink hover:opacity-90 transition">
          <Image
            src="/assets/logo.png"
            alt="VeriAudit logo"
            width={28}
            height={28}
            className="h-7 w-auto object-contain"
            priority
          />
          <span className="font-display text-xl tracking-tight font-semibold">VeriAudit</span>
        </Link>

        {/* Center navigation */}
        <ul className="hidden items-center gap-1 sm:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full px-3 py-1 text-xs font-medium text-body hover:bg-surface-soft hover:text-ink transition"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right cluster: primary CTA + theme toggle */}
        <div className="flex items-center gap-2">
          <a
            href="mailto:Veriaudit.com@gmail.com?subject=VeriAudit%20Product%20Inquiry%20%E2%80%94%20Book%20a%20Call"
            className="inline-flex h-8 items-center justify-center rounded-full bg-ink px-3.5 text-xs font-medium text-canvas hover:bg-primary shadow-sm transition"
          >
            Book a Call
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}