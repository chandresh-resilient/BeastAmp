# BEAST AMP™ — Supabase Setup (Global Single-Scan QR Verification)

This connects `/verify` to a central Postgres database so **every phone worldwide shares the exact same scan count**, and redeploys/pod restarts never wipe scan history.

## Step 1 — Create a free Supabase project
1. Go to [supabase.com](https://supabase.com) and create a new project (region **Mumbai / ap-south-1** recommended for India).
2. Wait ~1 minute for the database to finish provisioning.

## Step 2 — Run the SQL files
In your Supabase Dashboard → **SQL Editor**:
1. Paste & **Run** [`schema.sql`](./schema.sql).
2. Paste & **Run** [`seed-batch-001.sql`](./seed-batch-001.sql) — loads all **101 hashed QR codes** (100 `Batch-001` + 1 `Preview #001`).
   - Only **salted SHA-256 hashes** are stored (zero plaintext 12-digit codes).
   - Safe to re-run (`on conflict do nothing`).

## Step 3 — Add your Supabase keys to the website
1. In your Supabase Dashboard:
   - **API URL (`NEXT_PUBLIC_SUPABASE_URL`):** **Project Settings → Data API** → copy **API URL** (`https://xxxxxxxx.supabase.co` — with or without `/rest/v1`, both work automatically).
   - **Public key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`):** **Project Settings → API Keys** → copy your **Publishable key** (`sb_publishable_...`), **or** switch to the **Legacy anon, service_role API keys** tab and copy the **`anon` `public`** key (`eyJ...`). Both work automatically! *(Never use the `secret` / `service_role` key in the browser.)*
2. For local testing, copy [`.env.example`](../.env.example) to `.env.local` and paste those two values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   ```
3. In your hosting dashboard (**Vercel / Cloudflare Pages / Netlify / GitHub Actions**), add the exact same two environment variables and **redeploy / rebuild** (Next.js static export embeds `NEXT_PUBLIC_*` values at build time).

## Step 4 — Verify it works
- Scan a sticker on **Phone #1** → **Green: Authentic Product Confirmed (1st Verified Scan)**
- Scan the same sticker on **Phone #2** → **Amber: Genuine Barcode — Scanned Previously Only Once** (with the exact timestamp from Phone #1!)
- Scan a **3rd time** → **Amber: Genuine Barcode — Scanned Previously 2 Times**

## Viewing live scans / resetting a test code
Open Supabase **SQL Editor**:
```sql
-- Live scan activity
select batch_label, scan_count, first_scanned_at, last_scanned_at
from public.qr_codes
where scan_count > 0
order by last_scanned_at desc;

-- Reset a test sticker after testing
update public.qr_codes
set scan_count = 0, first_scanned_at = null, last_scanned_at = null
where batch_label = 'Preview #001';
```
