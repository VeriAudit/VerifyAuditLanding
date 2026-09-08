import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { SpikeMark } from "./SpikeMark";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Product", href: "#product" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-md">
        {/* Brand: spike-mark + wordmark */}
        <Link href="/" className="flex items-center gap-xs text-ink">
          <SpikeMark size={18} className="text-ink" />
          <span className="font-display text-xl tracking-tight">VeriAudit</span>
        </Link>

        {/* Center nav (desktop) */}
        <ul className="hidden items-center gap-xl md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm font-medium text-body hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right cluster: sign in, primary CTA, theme toggle */}
        <div className="flex items-center gap-md">
          <Link
            href="#signin"
            className="hidden text-sm font-medium text-body hover:text-ink sm:inline-block"
          >
            Sign in
          </Link>
          <Link
            href="#download"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-md text-sm font-medium text-on-primary hover:bg-primary-active"
          >
            Try VeriAudit
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}