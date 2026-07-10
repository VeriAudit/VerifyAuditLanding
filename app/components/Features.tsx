import { Upload, Wand2, Library } from "lucide-react";
import { FeatureCard } from "./FeatureCard";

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
      <div className="mx-auto max-w-content px-lg py-section">
        {/* Section header */}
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

        {/* 3-up feature grid */}
        <div className="grid gap-lg md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard
              key={f.title}
              icon={f.icon}
              title={f.title}
              description={f.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}