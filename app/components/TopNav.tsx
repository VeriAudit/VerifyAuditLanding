import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";

const links = [{ href: "/#how-it-works", label: "How it works" }, { href: "/#products", label: "Products" }, { href: "/pricing", label: "Pricing" }, { href: "/security", label: "Security" }, { href: "/#faq", label: "FAQ" }];
export function TopNav() {
  return <header className="site-header"><nav className="site-nav wrap" aria-label="Main navigation">
    <Link className="brand" href="/" aria-label="VeriAudit home"><Image src="/assets/logo.png" alt="" width={38} height={38} priority /><span>VeriAudit</span></Link>
    <div className="nav-links">{links.map(x => <Link key={x.href} href={x.href}>{x.label}</Link>)}</div>
    <Link className="button button-small" href="/book-demo">Book a demo</Link>
    <details className="mobile-nav"><summary aria-label="Open navigation"><Menu size={22}/></summary><div>{links.map(x=><Link key={x.href} href={x.href}>{x.label}</Link>)}<Link href="/book-demo">Book a demo</Link></div></details>
  </nav></header>
}
