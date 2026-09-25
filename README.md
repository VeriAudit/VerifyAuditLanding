# VeriAudit Landing Page

Marketing landing page for **VeriAudit** — an Excel add-in for Pakistani audit teams that imports PDF bank statements, scanned invoices, WHT challans and runs local OCR (Tesseract) + LLM parsing (Groq) to write structured rows straight into the workbook.

This is the marketing site. The actual product code lives in the [DataClearance](https://github.com/MuhammadMustafa18/dataclearance) repository.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- `next-themes` for dark/light toggle (localStorage + system pref)
- `lucide-react` for icons

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Design system

Editorial cream canvas + Excel-green primary + dark navy product surface — modeled on claude.com. Token reference in `tailwind.config.ts` and `app/globals.css`.
