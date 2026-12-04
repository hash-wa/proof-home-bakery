# Proof Home Bakery — Website Prototype

Modern, warm, mobile-first single-page website prototype for **Proof Home Bakery**, a one-woman bespoke cottage bakery run by **Hannah Hofrichter** in **Mendota Heights, Minnesota** (established 2016).

## Features

- **Artisanal Mobile-First Design:** Warm oatmeal/cream palette, espresso typography (`Fraunces` + `Plus Jakarta Sans`), thumb-friendly actions, and a mobile sticky bottom bar (`Request a Custom Bake` + `Hours & Pickup`).
- **Real Local Bakery Photography:** Showcases all 6 bakery photos in `public/images/` across the hero, dietary spotlight, specialty cards (with interactive pastry thumbnails), *"From Hannah's Oven"* gallery strip, and Hannah's Story.
- **No E-Commerce Cart:** Reflects made-to-order custom pricing with category pre-selection directly into the inquiry form (including Gluten-Free spotlight pre-fill).
- **Zero-Cost Serverless Inquiry Delivery:**
  - Instant push notifications via **[ntfy.sh](https://ntfy.sh)** (`POST https://ntfy.sh/<topic>`)
  - Email delivery via **[Web3Forms](https://web3forms.com)** in parallel (`Promise.allSettled`) with spam-blocking honeypot (`botcheck`)
  - Direct **"Prefer to text directly? Open in SMS"** mobile fallback pre-filled with the customer's selections
- **Local Pickup Logistics & Saturday Closure Validation:** Prominently highlights Mendota Heights pickup (`1627 Pamela Ln — local pickup only`), hours, and warns automatically if a Saturday pickup date is selected.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Environment Variables (Vercel / `.env.local`)

Copy `.env.example` to `.env.local` for local testing, or set these in **Vercel → Project Settings → Environment Variables**:

| Variable | Purpose | Default Fallback |
| --- | --- | --- |
| `NEXT_PUBLIC_NTFY_TOPIC` | Instant push notification topic on `ntfy.sh` | `proof-bakery-alerts-9823` |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Free Web3Forms access key for email delivery | `YOUR_WEB3FORMS_ACCESS_KEY` |
| `NEXT_PUBLIC_BAKERY_PHONE` | Phone number (E.164) for pre-filled `sms:` fallback | `+16515550199` |

## Deploying to Vercel

Import this repository into Vercel with the default Vite preset:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
