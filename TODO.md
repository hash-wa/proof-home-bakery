# Proof Home Bakery — Launch & Client Hand-Off Checklist

Keep track of preview setup, transferring ownership to Hannah's own accounts, and final launch checks.

---

## 1. Preview Setup (Completed)

- [x] **Populate Sanity Studio with starter photos & content (`npm run seed:sanity`)** *(Done! Remember to delete the temporary `temp-seed` token in Sanity Manage → API → Tokens.)*
- [x] **Allow `/studio` login on the preview Vercel domain**
  - Added `https://proof-home-bakery.vercel.app` under **Sanity Manage → API → CORS Origins** with **Allow credentials** enabled.
- [x] **Invite Hannah to Sanity**
  - Invited Hannah Hofrichter as an **Editor** in Sanity Manage so she can sign in at `/studio` from her phone.
- [x] **Enable instant publish updates (free webhook)**
  - Configured GROQ webhook on Create / Update / Delete pointing to `https://proof-home-bakery.vercel.app/api/revalidate`, signed with `SANITY_REVALIDATE_SECRET`.
- [x] **Confirm preview Vercel Environment Variables**
  - Configured Public Config (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BAKERY_PHONE`) and Sensitive Server Secrets (`WEB3FORMS_KEY`, `NTFY_TOPIC`, `SANITY_REVALIDATE_SECRET`), then redeployed.

---

## 2. Client Hand-Off to Hannah's Own GitHub, Vercel & Sanity Accounts

- [ ] **Move code to Hannah's GitHub account**
  - Either transfer `hash-wa/proof-home-bakery` via **GitHub → Settings → Danger Zone → Transfer ownership**, **or** push a clean copy to a new repo under Hannah's GitHub account.
  - *(Optional)* Keep yourself added as a collaborator on Hannah's repo if you will help with occasional updates.
- [ ] **Create Hannah's Web3Forms key & private `ntfy.sh` topic**
  - At `https://web3forms.com`, generate a free access key linked to **Hannah's real email address** (`WEB3FORMS_KEY`).
  - Pick a fresh private `ntfy.sh` topic name (`NTFY_TOPIC`) and subscribe to it in the free **ntfy** app on Hannah's phone.
- [ ] **Deploy under Hannah's Vercel account**
  - Sign into **Hannah's Vercel account** → **Add New → Project** → import Hannah's GitHub repo (Next.js preset is detected automatically via `vercel.json`).
  - Add Environment Variables in **Hannah's Vercel → Settings → Environment Variables**:
    - **Public Config:**
      - `NEXT_PUBLIC_SANITY_PROJECT_ID` = `6p6r9qed`
      - `NEXT_PUBLIC_SANITY_DATASET` = `production`
      - `NEXT_PUBLIC_SITE_URL` = Hannah's new live URL (e.g., `https://<hannah-project>.vercel.app` or her custom domain `https://proofhomebakery.com`)
      - `NEXT_PUBLIC_BAKERY_PHONE` = Hannah's real E.164 SMS number (`+1...`)
    - **Server Secrets (marked Sensitive):**
      - `WEB3FORMS_KEY` = Hannah's Web3Forms access key
      - `NTFY_TOPIC` = Hannah's private `ntfy.sh` topic
      - `SANITY_REVALIDATE_SECRET` = shared secret matching the Sanity Publish Webhook
  - *(Optional)* Connect Hannah's custom domain under **Hannah's Vercel → Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` and redeploy once so `/sitemap.xml`, `/robots.txt`, share previews, and `Bakery` JSON-LD all use her final domain.
- [ ] **Point Sanity (`6p6r9qed`) to Hannah's live domain & transfer/upgrade access**
  - **CORS Origins (`api#cors`):** Add Hannah's new live Vercel URL (and custom domain, if connected) with **Allow credentials** enabled.
  - **Instant Publish Webhook (`api#webhooks`):** Update the webhook URL to `https://<hannah-live-domain>/api/revalidate` (and update its Secret if `SANITY_REVALIDATE_SECRET` was rotated).
  - **Project Membership (`members`):** Upgrade Hannah from **Editor** to **Administrator** (or transfer Sanity project ownership to Hannah's account so she owns the free-tier CMS permanently).
- [ ] **Retire the temporary preview deployment**
  - Once Hannah's live Vercel site is verified, pause or delete the temporary preview project (`proof-home-bakery.vercel.app`) and remove its old preview CORS origin from Sanity so search engines only index Hannah's official site.

---

## 3. Hannah Review & Final Live Launch Test

- [ ] **Review legal & bakery copy in `/studio`**
  - Verify **Allergy & Kitchen Notice**, **Minnesota Cottage Food Law** notice, pickup location label, weekly hours, deposit policy, minimum lead days (`minLeadDays`), and Google Maps / Google Reviews / Facebook links.
  - Optionally ask Hannah for a crisp, natural-light kitchen portrait photo (800×800px or larger) and upload it under **Site Settings → Meet Hannah**.
- [ ] **Run one live end-to-end test inquiry on Hannah's final URL**
  - Submit a test request on Hannah's live site and confirm Hannah receives both the Web3Forms email and `ntfy.sh` push notification, plus tap **Open in SMS** on a phone to confirm the pre-filled text opens to her real number.
  - Publish one tiny edit in Hannah's `/studio` and verify the webhook updates her live site instantly.
- [ ] **Final cleanup**
  - Delete or archive this `TODO.md` from Hannah's repo once all items are checked off.
