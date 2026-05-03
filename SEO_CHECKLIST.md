# SEO Checklist — CineMuse

A pragmatic checklist for ranking and earning. Items marked ✅ are already implemented in the codebase; ones marked ⬜ require your action.

---

## Technical SEO (already in code)

- ✅ Per-page metadata (title, description, keywords) via `lib/seo.js`
- ✅ Open Graph + Twitter Card tags on every page
- ✅ JSON-LD structured data:
  - `Article` schema on every post
  - `BreadcrumbList` on posts and category pages
  - `WebSite` with `SearchAction` on homepage
- ✅ Canonical URLs on every page
- ✅ Dynamic `sitemap.xml` (auto-includes new posts)
- ✅ `robots.txt` (blocks `/admin`, `/api`, `/search`)
- ✅ RSS feed at `/rss.xml`
- ✅ PWA manifest
- ✅ Mobile-first responsive design
- ✅ Optimized images (`next/image`, AVIF/WebP, responsive `sizes`)
- ✅ Font swap (FOUT, not FOIT) via Google Fonts loader
- ✅ Compressed responses + immutable static asset caching
- ✅ Security headers (X-Content-Type-Options, X-Frame-Options, Referrer-Policy)
- ✅ Search results page set to `noindex`
- ✅ Reading time on every article
- ✅ Internal linking automation (auto-links first occurrence of related post titles + tags)
- ✅ Breadcrumbs (visible + structured data)
- ✅ Related posts at the bottom of every article
- ✅ Fast loading: ISR + `revalidate` on homepage and category pages

---

## Pre-launch checklist

### Branding & assets
- ⬜ Replace `/public/og-default.jpg` with a 1200×630 OG image for your brand
- ⬜ Replace `/public/favicon.ico`, `/public/icon-192.png`, `/public/icon-512.png`
- ⬜ Replace `/public/logo.png` (used in JSON-LD)
- ⬜ Update `lib/config.js`: `siteConfig.name`, `description`, `tagline`, `keywords`, `email`, `twitter`

### Content
- ⬜ Publish at least **15 posts** before applying for AdSense
- ⬜ Each post: 500–1000 words, original, well-formatted with H2/H3 subheadings
- ⬜ Each post has a unique cover image (not stock photo overuse)
- ⬜ Each post targets ONE primary keyword and 2–3 secondary keywords
- ⬜ At least 3 posts in each main category

### Legal & trust
- ⬜ Privacy page reviewed and accurate (`/privacy`)
- ⬜ Terms page reviewed and accurate (`/terms`)
- ⬜ Affiliate disclosure visible (already in footer + on articles with affiliate blocks)
- ⬜ Contact form working and email forwarded to a monitored inbox

### Verification & analytics
- ⬜ Domain verified in Google Search Console
- ⬜ `sitemap.xml` submitted to Search Console
- ⬜ Google Analytics 4 installed and confirmed firing in real-time
- ⬜ Bing Webmaster Tools set up (often forgotten — adds 5–10% of traffic)

---

## Keyword strategy (movie niche example)

### Low-competition keyword patterns to target
1. **"Movies like [popular film]"** — easy traffic, evergreen
2. **"Best [genre] movies on [streamer] [year]"** — high commercial intent + affiliate potential
3. **"Is [movie] worth watching?"** — long-tail, low competition
4. **"[Movie] explained"** — strong dwell time
5. **"What to watch [mood/scenario]"** — e.g. "what to watch when you're sad", "what to watch on a rainy day"

### Tools
- **Free**: Google's "People also ask" + autocomplete, Reddit niche subreddits, AnswerThePublic
- **Cheap**: Keywords Everywhere ($1.25/mo), Ubersuggest free tier
- **Pro**: Ahrefs, SEMrush, Mangools KWFinder

### Targeting rules of thumb
- Aim for keywords with **<30 KD** (Ahrefs) or **<35 difficulty** (SEMrush) when starting out.
- Search volume of 200–2000/mo is the sweet spot. Below 200 = not worth it. Above 2000 = too competitive when new.
- Read the top 5 ranking articles for your target keyword. If they're all 1500+ words and yours is 600, expect to lose.

---

## On-page SEO (per article)

### Title
- ⬜ Primary keyword in the first 60 characters
- ⬜ Includes a number, year, or emotional hook ("Best", "Definitive", "Hidden", "Why")
- ⬜ Under 60 characters total to avoid truncation in SERPs

### URL slug
- ⬜ 3–5 words max
- ⬜ Includes primary keyword
- ⬜ No stop words ("the", "a", "and") unless meaningful

### Meta description
- ⬜ 140–160 characters
- ⬜ Includes primary keyword once
- ⬜ Has a clear CTA or value prop ("Find out which", "Our verdict", "Hand-picked")

### Body
- ⬜ Primary keyword in first 100 words
- ⬜ Primary keyword in at least one H2 subheading
- ⬜ 3+ semantically related (LSI) keywords throughout
- ⬜ At least 3 internal links to other posts (the auto-linking handles this)
- ⬜ At least 1 outbound link to an authoritative source
- ⬜ Cover image with descriptive `alt` text
- ⬜ Article ends with a clear next action (related posts, newsletter, comment prompt — already in template)

---

## Off-page SEO (link building, weeks 2–12)

| Tactic | Effort | Impact |
|---|---|---|
| Guest posts on niche blogs | High | Very high |
| HARO (Help A Reporter Out) responses | Medium | High |
| Reddit + Quora helpful answers w/ link | Low | Medium (slow build) |
| Pinterest pins for every post | Low | Very high in lifestyle/movie niches |
| Niche Facebook group sharing | Low | Medium |
| Podcast guesting | High | Very high (also drives direct traffic) |
| Resource-page outreach | Medium | High |

---

## Monthly maintenance (15 min/week)

- ⬜ Check Search Console "Coverage" for new errors
- ⬜ Check "Performance" → which pages are getting impressions but no clicks? Rewrite those titles/meta descriptions.
- ⬜ Update your top 5 articles with fresh info, new related links, and bump `publishedAt`. Google rewards freshness.
- ⬜ Add 1–2 internal links from older, ranking pages to newer posts you want to push.
- ⬜ Review Google Analytics top pages — double down on what works, prune what doesn't (consolidate or `noindex`).

---

## Common SEO mistakes to avoid

- 🚫 **Publishing thin content**: <400 words rarely ranks for anything competitive
- 🚫 **Keyword stuffing**: write naturally; modern Google penalizes density above ~2%
- 🚫 **Ignoring search intent**: if the top results are listicles, don't write a tutorial
- 🚫 **Targeting head terms early**: "best movies" is unrankable for a new site. Go long-tail.
- 🚫 **Buying backlinks**: Google's algorithms detect this. You'll be penalized.
- 🚫 **Copying competitors verbatim**: duplicate content = no rankings.
- 🚫 **Not interlinking**: a post with zero internal links is an SEO orphan. (Auto-linking helps but you should still add 2–3 manual contextual links per post.)
- 🚫 **Slow images**: always upload under 500 KB even though `next/image` will serve optimized versions, the source still matters.

---

## Realistic timeline (new domain)

| Month | Expected traffic | What to focus on |
|---|---|---|
| 1 | 0–100 visits | Publishing 15+ posts, technical SEO, social setup |
| 2 | 100–500 | First articles indexed, more content, off-page outreach |
| 3 | 500–2,000 | Apply for AdSense, refine top-performing posts |
| 4–6 | 2k–10k | Compounding traffic, link building, scale content |
| 6–12 | 10k–50k+ | Profitable. Now you can hire writers / scale aggressively. |

A new domain typically takes **3–6 months** before significant Google traffic. Don't be discouraged in months 1–2. Stay consistent. The site has compounding value.

---

## Tools I'd actually pay for

| Tool | Price | Why |
|---|---|---|
| Ahrefs Lite or SEMrush | $99/mo | After month 3, only when traffic justifies it |
| Cloudflare | Free | DNS + extra caching layer |
| ConvertKit / Buttondown | Free tier | Email list = traffic you own |
| Canva Pro | $15/mo | OG images and Pinterest pins fast |

Skip everything else until you're profitable.
