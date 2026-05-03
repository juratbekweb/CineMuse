/**
 * Seed script — creates an admin user from .env credentials
 * and inserts 5 sample posts so the homepage isn't empty on first run.
 *
 * Usage: npm run seed
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('✗ MONGODB_URI is not set in .env.local');
  process.exit(1);
}

const userSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true, lowercase: true },
    passwordHash: String,
    name: String,
    role: { type: String, default: 'admin' },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    title: String,
    slug: { type: String, unique: true },
    excerpt: String,
    content: String,
    coverImage: String,
    category: String,
    tags: [String],
    author: String,
    metaTitle: String,
    metaDescription: String,
    keywords: [String],
    affiliateLinks: [{ label: String, url: String, provider: String }],
    featured: Boolean,
    trending: Boolean,
    published: Boolean,
    publishedAt: Date,
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const samples = [
  {
    title: 'The 12 Best Sci-Fi Films of the Decade, Definitively Ranked',
    category: 'top-10',
    featured: true,
    trending: true,
    tags: ['sci-fi', 'best-of', 'ranked'],
    coverImage: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=1600',
    excerpt:
      'From mind-bending originals to franchise reinventions, these are the science fiction films that defined the last ten years of cinema.',
    content: `## The decade in sci-fi

The last ten years of science fiction have been a creative renaissance. Streaming budgets and theatrical risks pushed filmmakers to reimagine what the genre could be — from intimate first-contact stories to galaxy-spanning epics.

We watched every major release, debated for weeks, and ranked the twelve films that will still matter in twenty years.

## 12. Annihilation (2018)

Alex Garland's adaptation of Jeff VanderMeer's novel is a hypnotic, deeply unsettling meditation on self-destruction. Natalie Portman leads a team of scientists into "the Shimmer," and what emerges is one of the most beautifully alien films of the era.

## 11. Arrival (2016)

A first-contact story that prioritizes language over lasers. Amy Adams gives a career-best performance, and Denis Villeneuve proves he can do quiet awe as well as loud spectacle.

## 10. Ex Machina (2014)

Three actors, one location, and one of the sharpest scripts of the decade. The conversations between Domhnall Gleeson, Oscar Isaac, and Alicia Vikander have only become more relevant as AI moved from fiction to daily reality.

## The takeaway

If the next decade gives us even half this many great films, we'll be lucky. What did we miss? Drop your picks in the comments.`,
  },
  {
    title: 'Dune: Part Two Review — A Sequel That Actually Justifies Its Existence',
    category: 'reviews',
    trending: true,
    tags: ['dune', 'reviews', 'denis-villeneuve'],
    coverImage: 'https://images.unsplash.com/photo-1547991227-b8b76dad7c5b?w=1600',
    excerpt:
      'Denis Villeneuve delivers the rare blockbuster sequel that feels both bigger and more focused than the original. Here is our spoiler-free verdict.',
    content: `## A sequel with something to say

It's rare for a blockbuster to trust its audience. Dune: Part Two does — and that's the highest compliment I can pay it.

## The good

Hans Zimmer's score is somehow even more crushing the second time around. The cinematography during the desert combat sequences is genuinely unlike anything else in mainstream cinema right now. And Austin Butler turns in a quietly menacing performance that recalibrates the entire film's center of gravity.

## The not-so-good

The pacing in the second act sags slightly, and one major character arc gets shortchanged. But these are nitpicks in a film that otherwise feels like a miracle.

## Verdict

A must-watch on the biggest screen you can find. **9/10.**`,
  },
  {
    title: "Oscars 2026: Our Best Picture Predictions (And Why They'll Be Wrong)",
    category: 'predictions',
    trending: true,
    tags: ['oscars', 'predictions', 'awards'],
    coverImage: 'https://images.unsplash.com/photo-1489599735734-79b4af4ec9b1?w=1600',
    excerpt:
      "We've watched every major contender, talked to industry insiders, and built a model. Here's who we think wins Best Picture — and the dark horse nobody's talking about.",
    content: `## The frontrunners

The Academy loves a comeback story, and this year there are three of them in the race. We break down the top five contenders, the spoiler nobody saw coming, and why our model gives a 22% chance to a film most pundits have written off.

## Why predictions usually fail

Awards forecasting is part data, part vibes. The data is the easy part — guild wins, critics' awards, festival reception. The vibes are everything else: campaign momentum, voter fatigue, the "is it a movie movie?" question.

## Our top 5

1. The frontrunner everyone expects
2. The auteur darling
3. The crowd-pleaser
4. The international shock
5. The dark horse

Tune in on Oscar night. We'll be live-blogging.`,
  },
  {
    title: "What to Watch on Netflix This Weekend: 7 Films That Are Actually Worth Your Time",
    category: 'guides',
    tags: ['netflix', 'streaming', 'weekend'],
    coverImage: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600',
    excerpt:
      "Netflix's recommendation algorithm is a mess. Skip the homepage and stream these seven hand-picked films instead.",
    content: `## The Netflix problem

The interface is designed to keep you scrolling, not watching. Here's what's actually worth your two hours this weekend.

## 1. A genuinely funny comedy

Skip the algorithm-bait. This one earned its laughs.

## 2. A documentary that won't waste your time

Tight, focused, ninety minutes. No filler.

## 3. A thriller that respects your intelligence

You'll figure out the twist early. That's the point.

## Wrap-up

Bookmark this page — we update it every Friday.`,
    affiliateLinks: [
      { label: 'Try Netflix free', url: 'https://www.netflix.com', provider: 'Netflix' },
    ],
  },
  {
    title: 'Why "Mid" Movies Are Having a Moment (And Why That Is Good for Cinema)',
    category: 'news',
    tags: ['industry', 'opinion', 'mid-budget'],
    coverImage: 'https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=1600',
    excerpt:
      "After a decade of $200M tentpoles and $5M indies, the $30M-$60M 'mid-budget' film is quietly making a comeback. Here's why that matters.",
    content: `## Hollywood's missing middle

For ten years, studios bet exclusively on giants and ignored the middle. That gap is finally closing.

## What changed

Streamers learned that originality drives subscriptions more reliably than IP. Theatrical distributors saw audiences burn out on superhero saturation. And a generation of directors who came up in TV are demanding theatrical-scale canvases for character-first stories.

## What it means for you

Better films. More variety. Less reliance on existing IP. The next five years should be the most interesting in twenty.`,
  },
];

async function main() {
  await mongoose.connect(MONGODB_URI);
  const User = mongoose.models.User || mongoose.model('User', userSchema);
  const Post = mongoose.models.Post || mongoose.model('Post', postSchema);

  // Admin user
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@cinemuse.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMeImmediately!';

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      email: adminEmail,
      passwordHash: await bcrypt.hash(adminPassword, 12),
      name: 'Admin',
      role: 'admin',
    });
    console.log(`✓ Admin user created: ${adminEmail}`);
  } else {
    console.log(`• Admin user already exists: ${adminEmail}`);
  }

  // Sample posts
  let inserted = 0;
  for (const s of samples) {
    const slug = slugify(s.title);
    const exists = await Post.findOne({ slug });
    if (exists) {
      console.log(`• Skipping (exists): ${slug}`);
      continue;
    }
    await Post.create({
      ...s,
      slug,
      author: 'CineMuse Editorial',
      metaTitle: '',
      metaDescription: s.excerpt,
      keywords: s.tags,
      affiliateLinks: s.affiliateLinks || [],
      published: true,
      publishedAt: new Date(),
      views: Math.floor(Math.random() * 1000) + 100,
    });
    inserted++;
    console.log(`✓ Seeded: ${slug}`);
  }

  console.log(`\nDone. Inserted ${inserted} new post(s).`);
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error('✗ Seed failed:', e);
  process.exit(1);
});
