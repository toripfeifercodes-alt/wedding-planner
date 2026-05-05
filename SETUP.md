# Our Wedding Planner — Setup Guide

## Step 1: Install Node.js
Download and install from https://nodejs.org (LTS version).

---

## Step 2: Set Up Supabase

1. Go to https://supabase.com and create a free account + new project.
2. Give it a name (e.g. "our-wedding") and set a database password. Save it.
3. Once the project loads, go to the **SQL Editor** (left sidebar) and run this SQL:

```sql
-- Create the table
CREATE TABLE wedding_data (
  key TEXT PRIMARY KEY,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Allow public read/write (no auth needed — this is a private shared app)
ALTER TABLE wedding_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public access" ON wedding_data
  FOR ALL USING (true) WITH CHECK (true);

-- Enable Realtime on this table
ALTER PUBLICATION supabase_realtime ADD TABLE wedding_data;
```

4. Go to **Project Settings → API** and copy:
   - **Project URL** (looks like `https://xxxxxxxxxxxx.supabase.co`)
   - **anon public key** (long JWT string)

---

## Step 3: Add Environment Variables

In the `wedding-planner` folder, create a file called `.env.local`:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace the values with what you copied from Supabase.

---

## Step 4: Run Locally

Open Terminal, navigate to this folder, and run:

```bash
cd ~/Desktop/wedding-planner
npm install
npm run dev
```

Open http://localhost:5173 in your browser.
Both of you can use the app by sharing the deployed URL (Step 5).

---

## Step 5: Deploy to Vercel

1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   # Create a repo on github.com, then:
   git remote add origin https://github.com/YOUR_USERNAME/wedding-planner.git
   git push -u origin main
   ```

2. Go to https://vercel.com, sign in with GitHub, and click **Add New Project**.

3. Import your `wedding-planner` repository.

4. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL` → your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` → your Supabase anon key

5. Click **Deploy**. Vercel will give you a URL like `https://wedding-planner-xxxx.vercel.app`.

6. **Share that URL with your partner.** You'll both see changes in real time within seconds of each other typing.

---

## Add to iPhone Home Screen (PWA)

1. Open the Vercel URL in **Safari** on your iPhone.
2. Tap the **Share** button (box with arrow) at the bottom.
3. Tap **"Add to Home Screen"**.
4. Name it "Our Wedding" and tap **Add**.

The app will open full-screen like a native app, with no browser bar.

---

## How Real-Time Sync Works

- Every field you type into auto-saves to Supabase after ~0.7 seconds.
- The other person's app receives the update via Supabase Realtime in under 2 seconds.
- The sync dot in the header shows: **green** = synced, **gold** = saving, **red** = offline.
- If you go offline, your changes save locally and sync when you reconnect.

---

## PIN-Locked Section (Engagement Tab)

- The "Groom's Secret Section" in the Engagement tab is hidden behind PIN **1234**.
- The bride should stay out of this section — it holds the actual proposal details.
- All data (including the secret section) is stored in Supabase under the key `engagement_secret`.
- The PIN is enforced in the UI only — this is a privacy feature, not a security system.

---

## White Wedding Date = Countdown

Set the **Date** field in the **White Wedding** tab and the header countdown will appear automatically.
