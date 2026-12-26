# VeriAudit Landing Page

Marketing landing page for **VeriAudit** — an Excel add-in for Pakistani audit teams that imports PDF bank statements, scanned invoices, WHT challans and parses them with the Google Gemini API to write structured rows straight into the workbook.

This is the marketing site. The actual product code lives in the [DataClearance](https://github.com/MuhammadMustafa18/dataclearance) repository.

## Stack

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS 3
- `framer-motion` and `lenis` for scroll and motion effects
- `next-themes` for dark/light toggle (localStorage + system pref)
- `lucide-react` for icons

## Local development

Requires Node.js 24 (`nvm use` picks it up from `.nvmrc`). No environment variables are needed.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. If that port is taken, run `npm run dev -- -p 3001`.

`next dev` may generate an `AGENTS.md` with Next.js documentation pointers for AI coding agents.

## Checks

```bash
npm run lint
npm run typecheck
```

`next build` type-checks but does not lint, so run `npm run lint` before you push.

## Production build

```bash
npm run build
npm start
```

The build downloads Inter and JetBrains Mono from Google Fonts, so it needs network access.

## Deployment (Vercel)

The site is fully static and Vercel detects Next.js automatically, so no `vercel.json` or environment variables are needed. The Node.js version comes from `engines` in `package.json`.

- **From Git:** import the repository at https://vercel.com/new and keep the default settings. Pushes to `main` deploy to production, and other branches get preview deployments.
- **From the CLI:** run `vercel link` once, then `vercel` for a preview or `vercel --prod` for production.

## Design system

Editorial cream canvas + Excel-green primary + dark navy product surface — modeled on claude.com. Token reference in `tailwind.config.ts` and `app/globals.css`.
