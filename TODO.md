# Proof Home Bakery — Launch Checklist

Keep track of one-time setup and hand-off steps before sharing the live site with customers.

---

## 1. Sanity CMS Setup (One-Time)

- [x] **Populate Sanity Studio with starter photos & content (`npm run seed:sanity`)** *(Done! Remember to delete the temporary `temp-seed` token in Sanity Manage → API → Tokens.)*
- [x] **Allow `/studio` login on the live Vercel domain**
  - Added `https://proof-home-bakery.vercel.app` under **Sanity Manage → API → CORS Origins** with **Allow credentials** enabled.
- [x] **Invite Hannah to Sanity**
  - Invited Hannah Hofrichter as an **Editor** in Sanity Manage so she can sign in at `/studio` from her phone.
- [x] **Enable instant publish updates (free webhook)**
  - Configured GROQ webhook on Create / Update / Delete pointing to `https://proof-home-bakery.vercel.app/api/revalidate`, signed with `SANITY_REVALIDATE_SECRET`.

---

## 2. Vercel & Contact Delivery Config

- [x] **Confirm Vercel Environment Variables**
  - Configured Public Config (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BAKERY_PHONE`) and Sensitive Server Secrets (`WEB3FORMS_KEY`, `NTFY_TOPIC`, `SANITY_REVALIDATE_SECRET`), then redeployed.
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
