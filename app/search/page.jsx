import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { PostCard } from '@/components/PostCard';
import { buildMetadata } from '@/lib/seo';
import { AdUnit } from '@/components/AdUnit';
import { Search as SearchIcon } from 'lucide-react';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ searchParams }) {
  const q = searchParams?.q || '';
  return buildMetadata({
    title: q ? `Search: ${q}` : 'Search',
    description: 'Search across our movie reviews, lists, and predictions.',
    path: q ? `/search?q=${encodeURIComponent(q)}` : '/search',
    noIndex: true, // search results pages should not be indexed
  });
}

async function search(q) {
  if (!q) return [];
  try {
    await dbConnect();
    const results = await Post.find(
      { published: true, $text: { $search: q } },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .limit(30)
      .lean();
    return results.map((p) => ({ ...p, _id: String(p._id), publishedAt: p.publishedAt?.toString() }));
  } catch {
    // fallback to regex if text index not ready
    try {
      await dbConnect();
      const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      const results = await Post.find({
        published: true,
        $or: [{ title: re }, { excerpt: re }, { tags: re }],
      })
        .sort({ publishedAt: -1 })
        .limit(30)
        .lean();
      return results.map((p) => ({ ...p, _id: String(p._id), publishedAt: p.publishedAt?.toString() }));
    } catch {
      return [];
    }
  }
}

export default async function SearchPage({ searchParams }) {
  const q = (searchParams?.q || '').trim();
  const results = await search(q);

  return (
    <div className="container-wide py-12">
      <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Search</h1>

      <form action="/search" method="get" className="mt-6 flex gap-2 max-w-xl">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search films, reviews, lists…"
            className="input pl-9"
            autoFocus
          />
        </div>
        <button className="btn-primary">Search</button>
      </form>

      {q && (
        <p className="mt-4 text-sm text-ink-500">
          {results.length} result{results.length !== 1 ? 's' : ''} for <strong className="text-ink-800 dark:text-ink-200">"{q}"</strong>
        </p>
      )}

      <div className="mt-8">
        <AdUnit slot="1234567890" />
      </div>

      {results.length > 0 ? (
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      ) : q ? (
        <div className="mt-16 text-center text-ink-500">
          No matches. Try a different keyword.
        </div>
      ) : null}
    </div>
  );
}
