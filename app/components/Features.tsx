import { Play } from "lucide-react";

// Video path: Place your video in the public directory (e.g. /demo.mp4) or update this src path.
const VIDEO_SRC = "/demo.mp4";

export function Features() {
  return (
    <section id="demo-video" className="bg-canvas border-b border-hairline py-section scroll-mt-12">
      <div className="mx-auto max-w-content px-md">
        {/* Section Header */}
        <div className="mb-xl max-w-2xl">
          <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Product Walkthrough
          </span>
          <h2 className="text-display-lg text-ink">
            See VeriAudit in action.
          </h2>
          <p className="mt-md text-lg leading-relaxed text-body">
            Watch how VeriAudit automates data extraction, reconciliation, and working paper generation directly inside Excel.
          </p>
        </div>

        {/* Video Player Container */}
        <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface-card shadow-2xl">
          {/* Mock Window Title Bar */}
          <div className="flex items-center justify-between border-b border-hairline bg-surface-soft px-md py-xs text-xs font-mono text-muted">
            <div className="flex items-center gap-xs">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              <span className="ml-xs text-[11px] text-body">VeriAudit Walkthrough</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider text-muted">
              HD · Excel Add-in Walkthrough
            </span>
          </div>

          {/* Video Player Element */}
          <div className="relative aspect-video w-full bg-surface-dark flex items-center justify-center">
            <video
              src={VIDEO_SRC}
              controls
              poster="/hero.png"
              preload="metadata"
              className="h-full w-full object-cover"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}