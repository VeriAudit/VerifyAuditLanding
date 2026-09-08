"use client";

import { useState } from "react";
import { Mail, Copy, Check, Send, Sparkles } from "lucide-react";

export function Contact() {
  const tempEmail = "contact@veriaudit.com";
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    firm: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(tempEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${tempEmail}?subject=${encodeURIComponent(
      `Inquiry from ${formData.name || "Auditor"} (${formData.firm || "Audit Firm"})`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nFirm: ${formData.firm}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-canvas border-b border-hairline py-section">
      <div className="mx-auto max-w-content px-md">
        <div className="grid items-start gap-xl lg:grid-cols-[1fr_1.2fr]">
          {/* Left Column — Contact Info */}
          <div>
            <span className="mb-sm inline-block font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Contact Us
            </span>
            <h2 className="text-display-lg text-ink">
              Get in touch with our team.
            </h2>
            <p className="mt-md text-lg leading-relaxed text-body">
              Have questions about deploying VeriAudit, firm onboarding, or custom working paper formats? Send us an email directly.
            </p>

            {/* Email Contact Card */}
            <div className="mt-xl rounded-lg border border-hairline bg-surface-card p-lg">
              <div className="flex items-center gap-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-canvas text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-[0.14em] text-muted">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${tempEmail}`}
                    className="text-base font-medium text-ink hover:text-primary transition"
                  >
                    {tempEmail}
                  </a>
                </div>
              </div>

              <div className="mt-md flex items-center gap-xs">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-xs rounded-md border border-hairline bg-canvas px-sm py-xxs text-xs font-medium text-body hover:bg-surface-soft hover:text-ink transition"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${tempEmail}`}
                  className="inline-flex items-center gap-xs rounded-md bg-primary px-sm py-xxs text-xs font-medium text-on-primary hover:bg-primary-active transition"
                >
                  Send Email
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Quick Inquiry Form */}
          <div className="rounded-lg border border-hairline bg-surface-card p-xl">
            <h3 className="text-xl font-medium text-ink font-display">
              Send us a message
            </h3>
            <p className="mt-xxs text-sm text-body">
              Fill out the details below and it will open your email client ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-lg space-y-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.12em] text-muted mb-xxs">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Muhammad Ali"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-md border border-hairline bg-canvas px-sm py-xs text-sm text-ink placeholder:text-muted focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.12em] text-muted mb-xxs">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ali@firm.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-md border border-hairline bg-canvas px-sm py-xs text-sm text-ink placeholder:text-muted focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-muted mb-xxs">
                  Firm / Organization Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Chartered Accountants Practice"
                  value={formData.firm}
                  onChange={(e) =>
                    setFormData({ ...formData, firm: e.target.value })
                  }
                  className="w-full rounded-md border border-hairline bg-canvas px-sm py-xs text-sm text-ink placeholder:text-muted focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-muted mb-xxs">
                  Message / Inquiry
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your audit requirements, number of engagements, or questions..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full rounded-md border border-hairline bg-canvas px-sm py-xs text-sm text-ink placeholder:text-muted focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-10 w-full items-center justify-center gap-xs rounded-md bg-primary text-sm font-medium text-on-primary hover:bg-primary-active transition"
              >
                <Send className="h-4 w-4" />
                <span>Submit Inquiry</span>
              </button>

              {submitted && (
                <div className="rounded-md bg-surface-soft p-sm text-center text-xs text-primary font-medium">
                  Opening your email client to send your message to {tempEmail}.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
