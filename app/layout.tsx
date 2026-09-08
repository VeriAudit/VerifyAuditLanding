import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import { TopNav } from "./components/TopNav";
import { SmoothScroll } from "./components/SmoothScroll";
import { VeriAiBubble } from "./components/VeriAiBubble";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VeriAudit — Audit-ready evidence, organized as you go",
  description:
    "An Excel add-in for Pakistani audit teams. Import PDFs, run local OCR + LLM parsing, and write structured rows straight into your workbook.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="relative min-h-screen bg-canvas text-ink antialiased selection:bg-[#E8F2EC] selection:text-[#163326]">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll />
          <TopNav />
          <main>{children}</main>
          <VeriAiBubble />
        </ThemeProvider>
      </body>
    </html>
  );
}