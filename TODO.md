# Proof Home Bakery — Launch Checklist

Keep track of one-time setup and hand-off steps before sharing the live site with customers.

---

## 1. Sanity CMS Setup (One-Time)

- [ ] **Populate Sanity Studio with starter photos & content (`npm run seed:sanity`)**
  1. Go to **Sanity Manage → API → Tokens** and create a temporary **Editor** API token.
  2. Temporarily add `SANITY_API_WRITE_TOKEN=<your_token>` to your local `.env.local` file.
  3. Run `npm run seed:sanity` in the project folder to upload all 6 local bakery photos and publish starter `siteSettings`, `heroCarousel`, `orderFormConfig`, `menuCategory` (4), and `review` (3) documents.
  4. Remove `SANITY_API_WRITE_TOKEN` from `.env.local` and revoke the temporary token in Sanity Manage.
- [ ] **Allow `/studio` login on the live Vercel domain**
  - In **Sanity Manage → API → CORS Origins**, add your live production domain (e.g., `https://your-domain.vercel.app` or custom domain) with **Allow credentials** enabled.
- [ ] **Invite Hannah to Sanity**
  - Add Hannah Hofrichter as a project member in Sanity Manage so she can sign in at `/studio` from her phone.
- [ ] **Enable instant publish updates (free webhook)**
  - In **Sanity Manage → API → Webhooks**, create a GROQ webhook on Create / Update / Delete pointing to `https://<your-domain>/api/revalidate`, signed with `SANITY_REVALIDATE_SECRET`.

---

## 2. Vercel & Contact Delivery Config

- [ ] **Confirm Vercel Environment Variables**
  - **Public Config:** `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BAKERY_PHONE`
  - **Server Secrets (marked Sensitive):** `WEB3FORMS_KEY`, `NTFY_TOPIC`, `SANITY_REVALIDATE_SECRET`
- [ ] **Set Hannah's real contact details**
  - Update `NEXT_PUBLIC_BAKERY_PHONE` to Hannah's real E.164 phone number (`+1...`) for the pre-filled SMS fallback button.
  - Confirm Web3Forms is delivering to Hannah's real email address and Hannah is subscribed to the private `ntfy.sh` topic on her phone.
- [ ] **Connect custom domain (if applicable)**
  - Set `NEXT_PUBLIC_SITE_URL` to the final live URL (e.g., `https://proofhomebakery.com`) and redeploy so `/sitemap.xml`, `/robots.txt`, link previews, and `Bakery` JSON-LD all use the canonical domain.

---

## 3. Hannah Review & Final Live Test

- [ ] **Review legal & bakery copy in `/studio`**
  - Verify **Allergy & Kitchen Notice**, **Minnesota Cottage Food Law** notice, pickup location label, weekly hours, deposit policy, minimum lead days (`minLeadDays`), and Google Maps / Google Reviews / Facebook links.
  - Optionally ask Hannah for a crisp, natural-light kitchen portrait photo (800×800px or larger) and upload it under **Site Settings → Meet Hannah**.
- [ ] **Run one live end-to-end test inquiry**
  - Submit a test request on the live site and confirm Hannah receives both the Web3Forms email and `ntfy.sh` push notification, plus tap **Open in SMS** on a phone to confirm the pre-filled text looks right.
- [ ] **Optional cleanup before launch**
  - Delete or archive this `TODO.md` once all items are checked off.
