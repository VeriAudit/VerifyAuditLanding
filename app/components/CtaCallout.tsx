import Link from "next/link";

export function CtaCallout() {
  return (
    <section className="bg-canvas pb-section">
      <div className="mx-auto max-w-content px-md">
        <div className="rounded-lg bg-primary p-xxl text-center text-on-primary">
          <h2 className="text-display-md text-on-primary">
            Start your first audit in under five minutes.
          </h2>
          <p className="mx-auto mt-md max-w-xl text-lg leading-relaxed text-on-primary/90">
            Free for solo practitioners. Pro for teams. No credit card to try.
          </p>
          <div className="mt-xl flex flex-wrap items-center justify-center gap-md">
            <Link
              href="#download"
              className="inline-flex h-11 items-center justify-center rounded-md bg-canvas px-lg text-base font-medium text-ink hover:bg-surface-soft"
            >
              Get VerifyAudit
            </Link>
            <Link
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-md border border-on-primary/40 px-lg text-base font-medium text-on-primary hover:bg-primary-active"
            >
              Talk to the team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}