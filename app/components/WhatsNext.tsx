import { ArrowRight } from "lucide-react";

export function WhatsNext() {
  return (
    <section id="whats-next" className="bg-canvas pb-section">
      <div className="mx-auto max-w-content px-md">
        <div className="rounded-lg border border-hairline bg-surface-card p-xl">
          {/* Eyebrow row */}
          <div className="mb-md flex items-center gap-sm">
            <span className="inline-flex items-center rounded-pill bg-primary px-sm py-xxs text-xs font-medium uppercase tracking-[0.12em] text-on-primary">
              Next
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
              Group 3 · Cross Period Matching
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-display-md text-ink">
            What comes next, once extraction is signed off.
          </h2>

          {/* Lead paragraph */}
          <p className="mt-md max-w-3xl text-lg leading-relaxed text-body">
            Once extraction is confirmed accurate on real sample documents, the
            Cross Period Matching logic from Group 3 will be sent as the next
            written spec.
          </p>

          {/* Dependency note */}
          <div className="mt-lg rounded-md border border-hairline bg-canvas p-md">
            <p className="text-sm leading-relaxed text-body-strong">
              <span className="font-medium text-ink">Dependency:</span>{" "}
              That logic depends on{" "}
              <span className="font-medium text-ink">Invoice Master</span> and the{" "}
              <span className="font-medium text-ink">bank statement sheets</span>{" "}
              already existing correctly — so{" "}
              <span className="font-medium text-ink">Group 2 must be verified working first</span>.
            </p>
          </div>

          {/* Quiet CTA */}
          <div className="mt-lg inline-flex items-center gap-xs text-sm font-medium text-primary">
            <span>Read the Group 2 spec</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}