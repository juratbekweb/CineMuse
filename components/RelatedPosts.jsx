import { PostCard } from './PostCard';

export function RelatedPosts({ posts }) {
  if (!posts?.length) return null;
  return (
    <section className="mt-16 border-t border-ink-200 pt-10 dark:border-ink-800">
      <h2 className="font-display text-2xl font-bold">You might also like</h2>
      <div className="mt-6 grid gap-8 md:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}
