# CineMuse — Movie Recommendations Site

A production-ready Next.js 14 content site optimized for SEO, ad revenue (Google AdSense), and affiliate income. Built around a movie-recommendations niche but trivially re-skinnable to football predictions, daily-info, or any blog vertical.

![Stack](https://img.shields.io/badge/Next.js-14-black) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248) ![Vercel](https://img.shields.io/badge/Deploy-Vercel-black)

---

## Features

- **Next.js 14 App Router** with ISR (homepage and category pages cached for 5–10 min)
- **MongoDB + Mongoose** with text-search indexing
- **Tailwind CSS** with custom design tokens, dark/light mode, fluid typography
- **Full SEO suite**: per-page metadata, Open Graph, Twitter Cards, JSON-LD (Article, BreadcrumbList, WebSite), `sitemap.xml`, `robots.txt`, RSS feed, canonical URLs
- **Auto internal linking**: first mention of any other post's title or tag inside an article body becomes a clickable link
- **Auth-protected admin panel** at `/admin` with full CRUD for posts (Markdown editor, SEO overrides, affiliate JSON, featured/trending toggles)
- **Google AdSense slots** wired into header, in-article (top + bottom), sidebar, with a tasteful placeholder when the publisher ID is empty
- **Image optimization** via `next/image` with AVIF/WebP, responsive sizes
- **Performance**: compressed responses, immutable static caching, font swap, package-import optimization
- **Comments** with simple moderation flag, **newsletter signup** (provider-agnostic), **share buttons** (Twitter / Facebook / LinkedIn / copy link)
- **Schema-validated, sanitized Markdown rendering** (DOMPurify)

---

## Quick start

### 1. Install

```bash
npm install
```

### 2. Configure

```bash
cp .env.example .env.local
```

Edit `.env.local` and set:

| Variable | Required | Where to get it |
|---|---|---|
| `MONGODB_URI` | ✅ | [MongoDB Atlas](https://cloud.mongodb.com) → free M0 cluster → "Connect" → "Drivers" |
| `NEXTAUTH_SECRET` | ✅ | Run `openssl rand -base64 32` |
| `ADMIN_EMAIL` | ✅ | Your admin email (used by seed script) |
| `ADMIN_PASSWORD` | ✅ | Strong password (12+ chars) |
| `NEXT_PUBLIC_SITE_URL` | ✅ | `http://localhost:3000` for dev, your production URL otherwise |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | optional | `ca-pub-…` from your AdSense dashboard. Leave blank during dev. |
| `NEXT_PUBLIC_GA_ID` | optional | `G-XXXXXXXXXX` from Google Analytics |
| `NEXT_PUBLIC_GSC_VERIFICATION` | optional | Search Console verification meta-tag value |

### 3. Seed the database

```bash
npm run seed
```

This creates your admin user and inserts 5 sample posts so the homepage isn't empty on first run.

### 4. Run

```bash
npm run dev
```

- Public site → `http://localhost:3000`
- Admin → `http://localhost:3000/admin/login`

---

## Project structure

```
cinemuse/
├── app/
│   ├── page.jsx                  # Homepage (hero + trending + latest + ads)
│   ├── layout.jsx                # Root layout, fonts, AdSense, GA, theme
│   ├── globals.css               # Tailwind + custom tokens
│   ├── sitemap.js                # Dynamic sitemap.xml
│   ├── robots.js                 # robots.txt
│   ├── manifest.js               # PWA manifest
│   ├── rss.xml/route.js          # RSS feed
│   ├── not-found.jsx             # 404
│   ├── loading.jsx               # Route loading skeleton
│   ├── blog/[slug]/              # Single post page
│   ├── category/[slug]/          # Category page
│   ├── search/                   # Search results (noindex)
│   ├── about/, contact/          # Static pages
│   ├── privacy/, terms/          # Legal
│   ├── admin/
│   │   ├── login/                # Admin login
│   │   ├── dashboard/            # Posts list
│   │   ├── new/                  # Create post
│   │   └── edit/[id]/            # Edit post
│   └── api/
│       ├── auth/route.js         # Login / logout
│       ├── posts/route.js        # List / create
│       ├── posts/[slug]/route.js # Get / update / delete
│       └── comments/route.js     # Comments CRUD
├── components/
│   ├── Header.jsx, Footer.jsx
│   ├── PostCard.jsx              # Default / hero / compact variants
│   ├── AdUnit.jsx                # AdSense w/ placeholder fallback
│   ├── Newsletter.jsx, Comments.jsx, ShareButtons.jsx, RelatedPosts.jsx
│   ├── ThemeProvider.jsx
│   ├── ContactForm.jsx
│   └── admin/
│       ├── PostForm.jsx, DeleteButton.jsx, LogoutButton.jsx
├── lib/
│   ├── config.js                 # Site config (name, nav, categories)
│   ├── db.js                     # Mongoose connection (cached)
│   ├── auth.js                   # bcrypt + JWT cookies
│   ├── seo.js                    # Metadata + JSON-LD builders
│   └── utils.js                  # Markdown, slugs, auto-linking, dates
├── models/
│   ├── Post.js, User.js, Comment.js
├── scripts/
│   └── seed.js                   # Admin user + sample posts
├── public/
│   └── ads.txt, README.md (asset notes)
├── next.config.js, tailwind.config.js, postcss.config.js
├── DEPLOYMENT.md                 # Step-by-step Vercel deploy guide
├── SEO_CHECKLIST.md              # Pre/post-launch SEO checklist
└── README.md
```

---

## Switching niches

To pivot from movies → football predictions → daily info, change only:

1. **`lib/config.js`** — edit `siteConfig` (name, tagline, description, navigation, categories, keywords)
2. **Replace assets** in `public/` (favicon, og-default.jpg, icons)
3. **Re-seed** with niche-appropriate sample content (`scripts/seed.js`)

The codebase makes no assumptions about the niche.

---

## Adding a post

1. Sign in at `/admin/login`
2. Click **New post**
3. Write in Markdown. SEO meta is auto-generated from title + content unless you override it under "SEO overrides".
4. Add affiliate links as JSON in the "Affiliate links" panel. They render as a styled "Where to watch / buy" block at the bottom of the article.
5. Toggle **Featured** (homepage hero) or **Trending** (sidebar) as needed.
6. Hit **Publish post**.

The first mention of any other post's title or tag inside your article gets auto-linked. Stack this up over 50–100 posts and you have a self-reinforcing internal-linking SEO web.

---

## Monetization placement strategy

The homepage and article pages already include AdSense slots in the highest-CTR positions:

| Slot | Location | Recommended AdSense unit |
|---|---|---|
| Header banner | Below the hero | Display, Responsive |
| In-article (top) | After post intro / before content | In-article, Fluid |
| In-article (bottom) | Before tags / share | In-article, Fluid |
| Sidebar | Inside the homepage sidebar | Display, Responsive |

After AdSense approval, replace the `slot="…"` numeric IDs in `app/page.jsx` and `app/blog/[slug]/page.jsx` with your actual slot IDs from the AdSense dashboard.

---

## Going live

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the full step-by-step Vercel guide and [`SEO_CHECKLIST.md`](./SEO_CHECKLIST.md) for the pre-/post-launch checklist.

---

## License

MIT. Use it, fork it, monetize it. A credit link in your footer is appreciated but not required.
