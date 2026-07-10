import { Upload, Wand2, Library } from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Import documents",
    description:
      "PDF, JPG, PNG or XLSX. Drop them in, tag with a document type — bank statement, invoice, WHT challan, other — and VerifyAudit handles the rest.",
  },
  {
    icon: Wand2,
    title: "Extract structured data",
    description:
      "Two-stage pipeline: Tesseract OCR for scanned pages, Groq LLM for typed fields. Bank statements and invoices parse into clean, audit-ready rows.",
  },
  {
    icon: Library,
    title: "Searchable library",
    description:
      "Every imported file indexed in a hidden worksheet. Filter, audit-trail, export. Your documents never leave your machine — OCR runs locally.",
  },
];

export function Features() {
  return (
    <section id="product" className="bg-canvas">
      <div className="mx-auto max-w-content px-md py-section">
        {/* Section header — sits flush with the columns below, no extra card surface */}
        <div className="mb-xxl max-w-2xl">
          <span className="mb-sm inline-block text-xs font-medium uppercase tracking-[0.12em] text-muted">
            The workflow
          </span>
          <h2 className="text-display-lg text-ink">
            From a folder of PDFs to a working paper, in three steps.
          </h2>
          <p className="mt-md text-lg leading-relaxed text-body">
            VerifyAudit sits inside Excel. You import, it extracts, you keep going.
          </p>
        </div>

        {/* Three columns on canvas, divided by vertical hairlines (no card backgrounds) */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x md:divide-hairline">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={`px-md py-md md:py-xs ${idx === 0 ? "md:pl-0" : ""} ${
                  idx === features.length - 1 ? "md:pr-0" : ""
                }`}
              >
                <div className="mb-md inline-flex h-10 w-10 items-center justify-center rounded-md bg-surface-card">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mb-sm text-lg font-medium text-ink">{f.title}</h3>
                <p className="text-base font-normal leading-relaxed text-body">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}