# Proof Home Bakery — Next.js + Sanity CMS Website

Mobile-first Next.js App Router website for **Proof Home Bakery**, a one-woman bespoke cottage bakery run by **Hannah Hofrichter** in **Mendota Heights, Minnesota** (est. 2016), powered by an embedded **Sanity CMS Studio** at `/studio` (free tier) with 60-second ISR revalidation and full local fallback seed data.

## Highlights

- **v3 Airy Minimalist Layout + v5 Bold Proof Teal & Aqua Palette (Zero Orange):** Clean editorial typography (`Cormorant Garamond` + `DM Sans`) paired with Hannah's signature Proof teal (`#174447`) and aqua (`#65DFDF`) palette.
- **Embedded Sanity Studio (`/studio`):** Phone-friendly, non-technical editing for:
  - `siteSettings` (singleton): top no-walk-ins banner, allergen/kitchen disclaimer, Minnesota Cottage Food Law disclosure, editable About Hannah story & optional baker portrait, optional seasonal/holiday pre-order spotlight, pickup location label, Google Maps/Reviews & Facebook links, and business hours
  - `heroCarousel` (singleton): swipeable featured hero slides with hotspot cropping
  - `menuCategory` (list): sortable categories with multi-photo galleries, dietary tags, and tappable featured items
  - `orderFormConfig` (singleton): live open/paused toggle, minimum notice lead days, blocked vacation/booked pickup dates, deposit policy, dynamic dropdown options, allergy checkboxes, and placeholder text
  - `review` (list): curated Google & Facebook reviews
- **Interactive Frontend & Local SEO:** Scroll-away top announcement bar with slim sticky header, `next/image` optimized touch-swipeable hero carousel, clickable menu categories opening a mobile bottom-sheet photo gallery with tap-to-prefill items, prominent allergen & MN Cottage Food disclosure above the order form and in the footer, combined About + Reviews + Pickup/Maps trust band, intent-first custom order form with quick quantity chips, collapsible FAQ accordion, dynamic `Bakery` JSON-LD structured data, `/robots.txt`, `/sitemap.xml`, and server-only `/api/inquire` delivery via **Web3Forms** + **ntfy.sh** + direct pre-filled SMS fallback.
- **Zero-Crash Fallback Seed Data & One-Command Sanity Seeding:** Renders cleanly with Proof Home Bakery's local photography and copy before Sanity is connected, and includes `npm run seed:sanity` to populate Sanity Studio with all 6 local photos and starter content in one step.

## Environment Variables (`.env.local` / Vercel)

Copy `.env.example` to `.env.local` or configure these in **Vercel → Project Settings → Environment Variables**:

| Variable | Type | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Public Config | Sanity project ID from `https://www.sanity.io/manage` |
| `NEXT_PUBLIC_SANITY_DATASET` | Public Config | Sanity dataset name (default: `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Public Config | Sanity API date version (default: `2025-01-01`) |
| `NEXT_PUBLIC_BAKERY_PHONE` | Public Config | E.164 phone number for pre-filled `sms:` fallback |
| `WEB3FORMS_KEY` | **Server Secret** | Web3Forms access key used server-side in `POST /api/inquire` |
| `NTFY_TOPIC` | **Server Secret** | Private `ntfy.sh` push notification topic used server-side in `POST /api/inquire` |
| `SANITY_REVALIDATE_SECRET` | **Server Secret** | Shared secret for your free Sanity Publish Webhook (`POST /api/revalidate`) |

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
