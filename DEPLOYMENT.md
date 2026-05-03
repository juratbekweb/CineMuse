# Deployment Guide — CineMuse on Vercel

End-to-end deployment in roughly 30 minutes, including custom domain, AdSense, Search Console, and Analytics.

---

## Prerequisites

- A GitHub (or GitLab/Bitbucket) account
- A [Vercel](https://vercel.com) account (free Hobby tier is fine to start)
- A [MongoDB Atlas](https://cloud.mongodb.com) account (free M0 cluster)
- A domain name (optional but strongly recommended for SEO)
- An [AdSense](https://www.google.com/adsense) account (apply only after the site has 15+ quality posts and a clean privacy/terms page — both already included)

---

## Step 1: Set up MongoDB Atlas

1. Create a new project, then a free **M0** cluster.
2. Under **Database Access**, create a database user with a strong password.
3. Under **Network Access**, click "Allow access from anywhere" (`0.0.0.0/0`). Vercel's serverless IPs are dynamic.
4. Click **Connect** → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/cinemuse?retryWrites=true&w=majority
   ```
5. Replace `<password>` with the actual password and append `/cinemuse` as the database name (before the `?`).

---

## Step 2: Push to GitHub

```bash
cd cinemuse
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin git@github.com:YOUR_USERNAME/cinemuse.git
git push -u origin main
```

---

## Step 3: Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → select your repo.
2. Framework auto-detects as Next.js. **Don't change the build settings.**
3. Expand **Environment Variables** and add all of these:

| Variable | Value |
|---|---|
| `MONGODB_URI` | Your Atlas connection string |
| `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` and paste the output |
| `NEXTAUTH_URL` | `https://your-project.vercel.app` (update after custom domain) |
| `ADMIN_EMAIL` | Your admin login email |
| `ADMIN_PASSWORD` | Strong password (12+ characters) |
| `NEXT_PUBLIC_SITE_URL` | `https://your-project.vercel.app` (update after custom domain) |
| `NEXT_PUBLIC_SITE_NAME` | `CineMuse` (or your brand) |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Leave blank for now |
| `NEXT_PUBLIC_GA_ID` | Leave blank for now |

4. Click **Deploy**. First build takes ~2 minutes.

---

## Step 4: Seed the database

After the first successful deploy, seed your DB once from your local machine:

```bash
# Locally, with .env.local pointing to the SAME MongoDB URI:
npm run seed
```

You should see admin user + 5 sample posts created. Visit your live URL — the homepage will be populated.

---

## Step 5: Add your custom domain

1. In Vercel → your project → **Settings** → **Domains** → add `yourdomain.com` and `www.yourdomain.com`.
2. Vercel will show DNS records to add at your registrar. Typically:
   - `A` record → `76.76.21.21`
   - `CNAME` for `www` → `cname.vercel-dns.com`
3. SSL provisions automatically in 1–5 minutes.
4. Update `NEXT_PUBLIC_SITE_URL` and `NEXTAUTH_URL` env vars to your real domain → redeploy.

---

## Step 6: Submit to Google Search Console

1. Go to [search.google.com/search-console](https://search.google.com/search-console).
2. Add property → **URL prefix** → `https://yourdomain.com`.
3. Choose verification method **HTML tag**. Copy the value from the `content` attribute.
4. In Vercel, set the env var `NEXT_PUBLIC_GSC_VERIFICATION` to that value → redeploy.
5. Back in Search Console → click **Verify**.
6. Once verified, go to **Sitemaps** → submit `https://yourdomain.com/sitemap.xml`.
7. Use the **URL Inspection** tool on your homepage and request indexing for it. Repeat for 3–5 of your best posts to kickstart crawl.

---

## Step 7: Set up Google Analytics 4

1. Create a GA4 property at [analytics.google.com](https://analytics.google.com).
2. In **Data Streams**, create a Web stream for your domain. Copy the Measurement ID (`G-XXXXXXXXXX`).
3. Add `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` to your Vercel env vars → redeploy.
4. Real-time reports should start showing visitors within 5 minutes.

---

## Step 8: Apply for Google AdSense

**Don't apply until you have:**

- 15+ original, well-written posts (500–1000 words each)
- A clean Privacy page (`/privacy` — already included)
- A Terms page (`/terms` — already included)
- An About page (`/about` — already included)
- A Contact page (`/contact` — already included)
- Your site indexed in Google (check `site:yourdomain.com` returns results)
- 2+ weeks of consistent traffic from real users (not your own visits)

**To apply:**

1. Go to [adsense.google.com](https://adsense.google.com) → sign up with your domain.
2. Add the AdSense verification code. It's already wired into `app/layout.jsx` — just set `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX` in Vercel and redeploy.
3. Edit `public/ads.txt` and replace `pub-XXXXXXXXXXXXXXXX` with your real publisher ID.
4. Wait. Approval takes anywhere from a few hours to a few weeks.

**After approval**, create these ad units in AdSense and replace the placeholder slot IDs in the code:

| AdSense unit type | Where used in code |
|---|---|
| Display → Responsive | `<AdUnit slot="1234567890" />` (header banner) |
| In-article → Fluid | `<AdUnit slot="2345678901" format="fluid" layout="in-article" />` |
| In-article → Fluid | `<AdUnit slot="3456789012" format="fluid" layout="in-article" />` |

Replace each numeric `slot="…"` with your real slot ID from AdSense.

---

## Step 9: First-week launch routine

| Day | Action |
|---|---|
| 1 | Verify Search Console + submit sitemap + request indexing for homepage |
| 2 | Publish 3 posts. Manually request indexing for each in Search Console. |
| 3 | Set up social profiles (Twitter, Pinterest) and link from each post |
| 4 | Submit RSS feed to feedly.com and inoreader.com |
| 5 | Post 2 articles to relevant subreddits / forums (no spam — be helpful) |
| 6 | Reach out to 3 niche bloggers for a backlink trade or guest post |
| 7 | Check Search Console "Coverage" report — fix any indexing errors |

---

## Troubleshooting

**Build fails with "MONGODB_URI is not defined"**
- The build itself doesn't require MongoDB. The error is only thrown at runtime. If you see it during build, it means a page is calling `dbConnect()` at module load. Check if you accidentally moved a DB call outside an async function.

**Admin login returns 401**
- Confirm `ADMIN_EMAIL` and `ADMIN_PASSWORD` env vars are set in Vercel and you've redeployed since adding them.
- If the User collection is empty, the first login attempt with matching env credentials will auto-create the admin. Confirm you're using the exact email + password from your env.

**AdSense placeholders show forever after deployment**
- Set `NEXT_PUBLIC_ADSENSE_CLIENT_ID` in Vercel and redeploy. The placeholders only render when the client ID is empty.
- Until AdSense approves your account, ads won't render even with the ID set — that's normal.

**Sitemap is empty**
- Sitemap is generated from posts in MongoDB. Confirm `npm run seed` ran successfully and that your local `.env.local` `MONGODB_URI` matches the one in Vercel.

**"Hydration mismatch" warnings**
- These come from the theme provider during initial load and are harmless. They're suppressed by `suppressHydrationWarning` on `<html>`.

---

## Costs at launch

| Service | Free tier | When to upgrade |
|---|---|---|
| Vercel Hobby | 100 GB bandwidth/mo | When you hit ~50k monthly pageviews |
| MongoDB Atlas M0 | 512 MB storage | Long after you launch — easily holds 10k+ posts |
| Google AdSense | Free | Never — they pay you |
| Google Analytics | Free | Never |
| Domain | $10–15/year | n/a |

**You can run this entirely free until you start earning ad revenue.**
