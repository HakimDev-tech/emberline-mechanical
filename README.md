# Emberline Mechanical

Independent commercial concept website for a residential and light-commercial HVAC contractor (heating, cooling, ventilation, maintenance, and urgent dispatch), designed and engineered by **HK Labs**.

## Stack
- Next.js 15 (App Router) + React 19 + TypeScript strict
- Scoped CSS design tokens (graphite, thermal amber `#F59E0B`, refrigerant blue `#38BDF8`)
- `Barlow Condensed`, `IBM Plex Sans`, and `IBM Plex Mono` via `next/font/google`
- `lucide-react` icons

## Routes
- `/` — Conversion-focused home page (urgency strip, phone + estimate CTAs, services, plans, territories, standards)
- `/services` — HVAC service overview
- `/services/[slug]` — Dedicated pages for `ac-installation`, `heating-repair`, `hvac-maintenance`, and `emergency-services`
- `/service-areas` — Filterable territory directory (illustrative placeholder regions)
- `/about` — Operating standards and commissioning checklist
- `/contact` — Structured estimate & dispatch request brief (client-side preview only)

## Scripts
```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Portfolio Integrity & Production Notes
- Emberline Mechanical is a **fictional concept business**. No real license numbers, client testimonials, street addresses, or live dispatch guarantees are claimed.
- The contact phone number (`(555) 010-2400`) is a reserved placeholder.
- The `/contact` form validates inputs and generates a copyable local brief preview. **No backend email/CRM provider is connected yet**, so nothing is transmitted. Connect Resend, Postmark, or your CRM webhook before going live.
- Set `NEXT_PUBLIC_SITE_URL` in Vercel when deploying to a custom domain so canonical URLs, `sitemap.xml`, and `robots.txt` resolve automatically.
