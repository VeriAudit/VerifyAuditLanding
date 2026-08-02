"use client";

import { useState } from "react";
import { Bot, X, Sparkles, FileSearch, BarChart3, Shield } from "lucide-react";

const suggestions = [
  {
    icon: FileSearch,
    title: "Match last month's invoices",
    body: "Run the Bank Matcher on May 2024 to reconcile 412 transactions.",
  },
  {
    icon: BarChart3,
    title: "Summarize exceptions",
    body: "Group the 1,245 flagged issues by severity and entity.",
  },
  {
    icon: Shield,
    title: "Validate WHT challans",
    body: "Cross-check 78 challans against ATL thresholds and FBR rates.",
  },
];

export function VeriAiBubble() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 hidden sm:block">
      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Veri AI assistant"
          className="absolute bottom-20 right-0 w-80 overflow-hidden rounded-xl bg-white text-slate-900 shadow-2xl ring-1 ring-slate-200"
        >
          {/* Panel header */}
          <div className="flex items-center gap-sm bg-primary px-md py-sm text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
              <Bot className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="flex-1 leading-tight">
              <div className="text-sm font-semibold">Veri AI</div>
              <div className="text-[11px] text-white/80">
                Your audit copilot · Online
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-xxs text-white/80 hover:bg-white/15 hover:text-white"
              aria-label="Close Veri AI"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Panel body */}
          <div className="space-y-sm p-md text-sm">
            <div className="flex items-start gap-xs rounded-md bg-surface-soft px-sm py-xs text-[12px] text-body">
              <Sparkles className="mt-xxs h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Hi! I&apos;m Veri AI. Ask me anything about your audit data —
                I&apos;ll search, match, and summarize for you.
              </span>
            </div>

            <div className="text-[11px] font-semibold uppercase tracking-wide text-muted">
              Try a prompt
            </div>

            <ul className="space-y-xs">
              {suggestions.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="flex w-full items-start gap-sm rounded-md border border-hairline-soft bg-canvas px-sm py-xs text-left hover:border-primary/40 hover:bg-surface-soft"
                    >
                      <Icon
                        className="mt-xxs h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 leading-tight">
                        <span className="block text-xs font-semibold text-ink">
                          {s.title}
                        </span>
                        <span className="block text-[11px] text-muted">
                          {s.body}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Input row */}
            <div className="flex items-center gap-xs rounded-md border border-hairline bg-canvas px-sm py-xs">
              <input
                type="text"
                placeholder="Ask Veri AI…"
                aria-label="Ask Veri AI"
                className="flex-1 bg-transparent text-xs text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                className="rounded-md bg-primary px-sm py-xxs text-[11px] font-medium text-on-primary hover:bg-primary-active"
              >
                Send
              </button>
            </div>
            <div className="text-center text-[10px] text-muted-soft">
              Veri AI is in beta · responses may need review
            </div>
          </div>
        </div>
      )}

      {/* Bubble trigger — logo-only FAB */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="veri-ai-panel"
        aria-label="Open Veri AI"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary shadow-2xl ring-1 ring-black/10 transition hover:scale-105 hover:shadow-[0_20px_50px_-10px_rgba(33,115,70,0.5)]"
      >
        <Bot className="h-6 w-6" aria-hidden="true" />
        {/* Notification dot with subtle pulse */}
        <span className="pointer-events-none absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-60" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-rose-500 ring-2 ring-canvas" />
        </span>
      </button>
    </div>
  );
}
