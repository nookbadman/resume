# Resume — Anurak Chaophichit

Bilingual (**EN / TH**) Web Resume with dynamic Open Graph preview cards and 1-page A4 Vector PDF export, hosted on **Cloudflare Workers**.

## Live URLs
- **English (Default):** https://nookgoodman-resume.gus16102550.workers.dev/
- **Thai:** https://nookgoodman-resume.gus16102550.workers.dev/?lang=th

## Project Structure
- `index.html` — Page layout, Open Graph meta tags, font setup (`Times New Roman` / `Tinos` + `TH SarabunPSK` / `Sarabun`), Tailwind tokens, and A4 `@media print` stylesheet
- `data.js` — Bilingual resume content store (`en` / `th`); edit text, experience `period`, or certifications here
- `app.js` — Core UI logic (`initApp`, `updateDocumentMeta`, `renderResume`, `toggleLanguage`, `exportToPDF`, mobile A4 scaling, inline SVG icons)
- `worker.js` — Cloudflare Worker using `HTMLRewriter` to serve localized Thai Open Graph tags and `og-image-th.png` when `?lang=th` is shared
- `wrangler.jsonc` — Cloudflare Workers Static Assets & observability configuration
- `.assetsignore` — Keeps config/internal files (`worker.js`, `wrangler.jsonc`, `README.md`, etc.) out of public static serving
- `og-image.png` / `og-image-th.png` — Social preview cards (`1200×630` PNG) for EN & TH links
- `assets/` — Portrait (`profile.jpg`) and organization/college logos (`assets/logos/*.png`)

## Editing & Deploying
1. Edit resume content in `data.js`.
2. Deploy to Cloudflare Workers:
   ```bash
   npx wrangler deploy
   ```
