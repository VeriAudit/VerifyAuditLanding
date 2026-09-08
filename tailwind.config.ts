import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--canvas)",
        "surface-soft": "var(--surface-soft)",
        "surface-card": "var(--surface-card)",
        "surface-cream-strong": "var(--surface-cream-strong)",
        "surface-dark": "var(--surface-dark)",
        "surface-dark-elevated": "var(--surface-dark-elevated)",
        "surface-dark-soft": "var(--surface-dark-soft)",
        primary: "var(--primary)",
        "primary-active": "var(--primary-active)",
        "primary-disabled": "var(--primary-disabled)",
        ink: "var(--ink)",
        "body-strong": "var(--body-strong)",
        body: "var(--body)",
        muted: "var(--muted)",
        "muted-soft": "var(--muted-soft)",
        "on-primary": "var(--on-primary)",
        "on-dark": "var(--on-dark)",
        "on-dark-soft": "var(--on-dark-soft)",
        hairline: "var(--hairline)",
        "hairline-soft": "var(--hairline-soft)",
        "green-dark": "var(--green-dark)",
        "green-tint": "var(--green-tint)",
        "accent-teal": "var(--accent-teal)",
        "accent-amber": "var(--accent-amber)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Garamond", "Times New Roman", "serif"],
        sans: ["var(--font-body)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        pill: "9999px",
      },
      spacing: {
        section: "96px",
        xxl: "48px",
        xl: "32px",
        lg: "24px",
        md: "16px",
        sm: "12px",
        xs: "8px",
        xxs: "4px",
      },
      maxWidth: {
        content: "1400px",
      },
    },
  },
  plugins: [],
};

export default config;