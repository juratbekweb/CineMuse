import Link from 'next/link';
import Image from 'next/image';
import { formatDateShort, getReadingTime } from '@/lib/utils';
import { siteConfig } from '@/lib/config';

export function PostCard({ post, variant = 'default', priority = false }) {
  const category = siteConfig.categories.find((c) => c.slug === post.category);

  if (variant === 'hero') {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="group relative block overflow-hidden rounded-2xl"
      >
        <div className="relative aspect-[16/9] md:aspect-[2/1]">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-ink-800 to-accent" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
          {category && (
            <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider">
              {category.name}
            </span>
          )}
          <h2 className="mt-3 font-display text-2xl font-bold leading-tight md:text-4xl lg:text-5xl">
            {post.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/80 md:text-base line-clamp-2">{post.excerpt}</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-white/70">
            <span>{formatDateShort(post.publishedAt)}</span>
            <span>·</span>
            <span>{getReadingTime(post.content)}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link href={`/blog/${post.slug}`} className="group flex gap-3 items-start">
        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-ink-100 dark:bg-ink-800">
          {post.coverImage && (
            <Image src={post.coverImage} alt={post.title} fill sizes="64px" className="object-cover" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm leading-snug line-clamp-2 group-hover:text-accent transition-colors">
            {post.title}
          </h3>
          <p className="mt-1 text-xs text-ink-500">{formatDateShort(post.publishedAt)}</p>
        </div>
      </Link>
    );
  }

  // Default card
  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-100 dark:bg-ink-800">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-ink-200 to-ink-300 dark:from-ink-800 dark:to-ink-700" />
          )}
        </div>
        <div className="mt-4">
          {category && <span className="badge-accent">{category.name}</span>}
          <h2 className="mt-2 font-display text-xl font-bold leading-snug group-hover:text-accent transition-colors line-clamp-2">
            {post.title}
          </h2>
          <p className="mt-2 text-sm text-ink-500 line-clamp-2">{post.excerpt}</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-ink-500">
            <span>{formatDateShort(post.publishedAt)}</span>
            <span>·</span>
            <span>{getReadingTime(post.content)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
