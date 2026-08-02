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
    <div className="absolute -bottom-6 right-4 z-10 hidden sm:block">
      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Veri AI assistant"
          className="absolute bottom-16 right-0 w-72 overflow-hidden rounded-xl bg-white text-slate-900 shadow-2xl ring-1 ring-slate-200"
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

      {/* Bubble trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="veri-ai-panel"
        className="flex items-center gap-sm rounded-xl bg-white px-md py-sm text-left shadow-xl ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-2xl"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary">
          <Bot className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="leading-tight">
          <div className="text-xs font-semibold text-slate-900">
            Hi! I&apos;m Veri AI.
          </div>
          <div className="text-[11px] text-slate-500">Ask me anything.</div>
        </div>
        <span className="ml-xs flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-xs text-[10px] font-bold text-white">
          1
        </span>
      </button>
    </div>
  );
}
