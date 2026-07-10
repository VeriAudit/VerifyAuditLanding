import Link from "next/link";
import { Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-content px-md pb-section pt-section">
        <div className="grid items-center gap-xxl lg:grid-cols-2">
          {/* Left column — editorial headline + CTAs */}
          <div className="max-w-xl">
            <span className="mb-md inline-flex items-center gap-xs rounded-pill bg-surface-card px-sm py-xxs text-xs font-medium uppercase tracking-[0.12em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-teal" />
              For Pakistani audit teams
            </span>

            <h1 className="text-display-xl text-ink">
              Audit-ready evidence, organized as you go.
            </h1>

            <p className="mt-lg text-lg leading-relaxed text-body">
              VerifyAudit is an Excel add-in that imports PDF bank statements, scanned
              invoices, and WHT challans — then runs local OCR + an LLM parser to write
              structured rows straight into your workbook. No data leaves your machine.
            </p>

            <div className="mt-xl flex flex-wrap items-center gap-md">
              <Link
                href="#download"
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-lg text-base font-medium text-on-primary hover:bg-primary-active"
              >
                Try free for 30 days
              </Link>
              <Link
                href="https://youtu.be/9opYjf83a9A"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-xs justify-center rounded-md border border-hairline bg-canvas px-lg text-base font-medium text-ink hover:bg-surface-soft"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Watch the 90-second demo
              </Link>
            </div>

            <p className="mt-lg text-sm text-muted">
              Built on Tesseract + Groq. Excel 2016, 2019, 2021, and Microsoft 365.
            </p>
          </div>

          {/* Right column — dark product mockup card (code-window style) */}
          <div className="relative">
            <div className="rounded-xl bg-surface-dark p-xl shadow-[0_1px_3px_rgba(20,20,19,0.08)]">
              {/* Window chrome */}
              <div className="mb-md flex items-center justify-between">
                <div className="flex items-center gap-xs">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3a3835]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3a3835]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3a3835]" />
                </div>
                <span className="font-mono text-xs text-on-dark-soft">
                  hbl-statement.pdf → extract
                </span>
                <span className="font-mono text-xs text-accent-teal">running</span>
              </div>

              {/* Code body */}
              <pre className="overflow-x-auto rounded-md bg-surface-dark-soft p-md font-mono text-sm leading-relaxed text-on-dark">
                <code>
                  <span className="code-line" data-line="1" />
                  <span className="code-comment">{"// Stage 1: Tesseract OCR (local)"}</span>{"\n"}
                  <span className="code-line" data-line="2" />
                  <span className="code-keyword">{"const "}</span>
                  <span className="code-fn">pages</span>
                  <span className="code-keyword">{" = "}</span>
                  <span className="code-fn">pdfToPngs</span>
                  {"(statement)"}{"\n"}
                  <span className="code-line" data-line="3" />
                  <span className="code-keyword">{"const "}</span>
                  <span className="code-fn">rawText</span>
                  <span className="code-keyword">{" = "}</span>
                  <span className="code-fn">ocrPngs</span>
                  {"(pages)"}{"\n"}
                  <span className="code-line" data-line="4" />{"\n"}
                  <span className="code-line" data-line="5" />
                  <span className="code-comment">{"// Stage 2: Groq LLM (text → JSON)"}</span>{"\n"}
                  <span className="code-line" data-line="6" />
                  <span className="code-keyword">{"const "}</span>
                  <span className="code-fn">rows</span>
                  <span className="code-keyword">{" = "}</span>
                  <span className="code-keyword">{"await "}</span>
                  <span className="code-fn">groq</span>
                  {"(model: "}
                  <span className="code-string">{"llama-3.3"}</span>
                  {", schema: bank)"}{"\n"}
                  <span className="code-line" data-line="7" />{"\n"}
                  <span className="code-line" data-line="8" />
                  <span className="code-comment">{"// → 42 transactions written to sheet"}</span>{"\n"}
                  <span className="code-line" data-line="9" />
                  <span className="code-fn">writeSheet</span>
                  {"("}
                  <span className="code-string">{"HBL · Mar 2026"}</span>
                  {", rows) "}
                  <span className="code-num">{"42"}</span>
                  <span className="code-keyword">{" rows"}</span>
                </code>
              </pre>

              {/* Status bar */}
              <div className="mt-md flex items-center justify-between rounded-md bg-surface-dark-elevated px-md py-xs font-mono text-xs text-on-dark-soft">
                <span>OCR · 3 pages · 1.8s</span>
                <span className="text-accent-teal">✓ Groq · 0.9s</span>
                <span>Sheet · 42 rows</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}