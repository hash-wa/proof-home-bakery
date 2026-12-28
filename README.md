# Proof Home Bakery — Next.js + Sanity CMS Website

Mobile-first Next.js App Router website for **Proof Home Bakery**, a one-woman bespoke cottage bakery run by **Hannah Hofrichter** in **Mendota Heights, Minnesota** (est. 2016), powered by an embedded **Sanity CMS Studio** at `/studio` (free tier) with 60-second ISR revalidation and full local fallback seed data.

## Highlights

- **v3 Airy Minimalist Layout + v5 Bold Proof Teal & Aqua Palette (Zero Orange):** Clean editorial typography (`Cormorant Garamond` + `DM Sans`) paired with Hannah's signature Proof teal (`#174447`) and aqua (`#65DFDF`) palette.
- **Embedded Sanity Studio (`/studio`):** Phone-friendly, non-technical editing for:
  - `siteSettings` (singleton): top no-walk-ins banner, allergen/kitchen disclaimer, pickup location label, Google Maps/Reviews & Facebook links, and business hours
  - `heroCarousel` (singleton): swipeable featured hero slides with hotspot cropping
  - `menuCategory` (list): sortable categories with multi-photo galleries, dietary tags, and featured items
  - `orderFormConfig` (singleton): live open/paused toggle, deposit policy, dynamic dropdown options, allergy checkboxes, and placeholder text
  - `review` (list): curated Google & Facebook reviews
- **Interactive Frontend:** Persistent top announcement bar, touch-swipeable hero carousel, clickable menu categories opening a multi-photo gallery modal, prominent allergen disclosure above the order form and in the footer, Google Maps & reviews section, and dynamic custom order form backed by **Web3Forms** + **ntfy.sh** + direct pre-filled SMS fallback.
- **Zero-Crash Fallback Seed Data:** Renders cleanly with Proof Home Bakery's local photography and copy before Sanity is connected or populated.

## Environment Variables (`.env.local` / Vercel)

Copy `.env.example` to `.env.local` or configure these in **Vercel → Project Settings → Environment Variables**:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID from `https://www.sanity.io/manage` |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name (default: `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API date version (default: `2025-01-01`) |
| `SANITY_REVALIDATE_SECRET` | Server-only secret shared with your free Sanity Publish Webhook (`POST /api/revalidate`) for instant live updates |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Web3Forms access key for email notifications |
| `NEXT_PUBLIC_NTFY_TOPIC` | `ntfy.sh` push notification topic (default: `proof-bakery-alerts-9823`) |
| `NEXT_PUBLIC_BAKERY_PHONE` | E.164 phone number for pre-filled `sms:` fallback |

## Local Development

```bash
npm install
npm run dev
```

Visit:
- **Website:** `http://localhost:3000`
- **Sanity Studio:** `http://localhost:3000/studio`

## Production Build & Vercel Deployment

```bash
npm run build
npm run start
```

Deploy directly to Vercel with the **Next.js** framework preset. Remember to add your Vercel domain under **Sanity Manage → API → CORS Origins** with **Allow credentials** enabled so Hannah can sign in to `/studio`.
