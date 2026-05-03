import Link from 'next/link';
import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { PostCard } from '@/components/PostCard';
import { AdUnit } from '@/components/AdUnit';
import { Newsletter } from '@/components/Newsletter';
import { siteConfig } from '@/lib/config';
import { TrendingUp, Flame, Sparkles } from 'lucide-react';

export const revalidate = 300; // ISR: refresh homepage every 5 min

async function getHomeData() {
  try {
    await dbConnect();
    const [hero, trending, latest, featured] = await Promise.all([
      Post.findOne({ published: true, featured: true }).sort({ publishedAt: -1 }).lean(),
      Post.find({ published: true, trending: true }).sort({ publishedAt: -1 }).limit(5).lean(),
      Post.find({ published: true }).sort({ publishedAt: -1 }).limit(9).lean(),
      Post.find({ published: true }).sort({ views: -1 }).limit(5).lean(),
    ]);
    return {
      hero: hero || (latest[0] ?? null),
      trending: trending.length ? trending : latest.slice(0, 5),
      latest: latest.slice(hero ? 0 : 1),
      popular: featured,
    };
  } catch (e) {
    console.error('[home] db error', e);
    return { hero: null, trending: [], latest: [], popular: [] };
  }
}

function serialize(p) {
  if (!p) return null;
  return { ...p, _id: String(p._id), publishedAt: p.publishedAt?.toString(), updatedAt: p.updatedAt?.toString(), createdAt: p.createdAt?.toString() };
}

export default async function HomePage() {
  const data = await getHomeData();
  const hero = serialize(data.hero);
  const trending = data.trending.map(serialize);
  const latest = data.latest.map(serialize);
  const popular = data.popular.map(serialize);

  return (
    <>
      {/* Hero */}
      <section className="container-wide pt-8 pb-12">
        {hero ? (
          <PostCard post={hero} variant="hero" priority />
        ) : (
          <EmptyHero />
        )}
      </section>

      {/* Header banner ad */}
      <section className="container-wide pb-8">
        <AdUnit slot="1234567890" />
      </section>

      {/* Main grid: latest + sidebar */}
      <section className="container-wide pb-16">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <SectionHeader icon={Flame} title="Latest reviews & lists" href="/category/reviews" />
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                {latest.slice(0, 4).map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>

            {/* In-article ad */}
            <AdUnit slot="2345678901" format="fluid" layout="in-article" />

            <div>
              <SectionHeader icon={Sparkles} title="Editor's picks" href="/category/top-10" />
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                {latest.slice(4, 8).map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="card p-6">
              <SectionHeader icon={TrendingUp} title="Trending now" small />
              <ul className="mt-4 space-y-4">
                {trending.map((p, i) => (
                  <li key={p.slug} className="flex items-start gap-3">
                    <span className="font-display text-2xl font-bold text-ink-300 dark:text-ink-700 leading-none">
                      0{i + 1}
                    </span>
                    <PostCard post={p} variant="compact" />
                  </li>
                ))}
                {!trending.length && <li className="text-sm text-ink-500">No trending posts yet.</li>}
              </ul>
            </div>

            <Newsletter />

            <AdUnit slot="3456789012" />

            <div className="card p-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink-500">Browse categories</h3>
              <ul className="mt-3 space-y-2">
                {siteConfig.categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/category/${c.slug}`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-ink-100 dark:hover:bg-ink-800"
                    >
                      <span>{c.name}</span>
                      <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function SectionHeader({ icon: Icon, title, href, small }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className={`flex items-center gap-2 font-display font-bold ${small ? 'text-base' : 'text-2xl md:text-3xl'}`}>
        {Icon && <Icon className={`text-accent ${small ? 'h-4 w-4' : 'h-6 w-6'}`} />}
        {title}
      </h2>
      {href && (
        <Link href={href} className="text-sm font-medium text-accent hover:underline whitespace-nowrap">
          See all →
        </Link>
      )}
    </div>
  );
}

function EmptyHero() {
  return (
    <div className="card p-10 text-center">
      <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
        {siteConfig.tagline}
      </h1>
      <p className="mt-4 text-ink-500 max-w-2xl mx-auto">
        Your editorial feed is empty. Sign in to the admin panel and publish your first article to bring this homepage to life.
      </p>
      <Link href="/admin/login" className="btn-primary mt-6">Open admin →</Link>
    </div>
  );
}
