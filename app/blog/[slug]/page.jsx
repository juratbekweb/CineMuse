import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { siteConfig } from '@/lib/config';
import { buildMetadata, articleSchema, breadcrumbSchema } from '@/lib/seo';
import { renderMarkdown, autoInternalLinks, formatDate, getReadingTime } from '@/lib/utils';
import { AdUnit } from '@/components/AdUnit';
import { ShareButtons } from '@/components/ShareButtons';
import { RelatedPosts } from '@/components/RelatedPosts';
import { Comments } from '@/components/Comments';
import { Newsletter } from '@/components/Newsletter';

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  if (!post) return { title: 'Not found' };
  return buildMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    author: post.author,
    keywords: post.keywords?.length ? post.keywords : post.tags,
  });
}

async function getPost(slug) {
  try {
    await dbConnect();
    const post = await Post.findOneAndUpdate(
      { slug, published: true },
      { $inc: { views: 1 } },
      { new: true }
    ).lean();
    if (!post) return null;
    return { ...post, _id: String(post._id), publishedAt: post.publishedAt?.toString(), updatedAt: post.updatedAt?.toString() };
  } catch {
    return null;
  }
}

async function getRelated(post) {
  try {
    await dbConnect();
    const posts = await Post.find({
      published: true,
      slug: { $ne: post.slug },
      $or: [{ category: post.category }, { tags: { $in: post.tags || [] } }],
    })
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean();
    return posts.map((p) => ({ ...p, _id: String(p._id), publishedAt: p.publishedAt?.toString() }));
  } catch {
    return [];
  }
}

async function buildInternalLinkMap(currentSlug) {
  try {
    await dbConnect();
    const posts = await Post.find({ published: true, slug: { $ne: currentSlug } })
      .select('title slug tags')
      .limit(50)
      .lean();
    const map = [];
    for (const p of posts) {
      map.push({ keyword: p.title, href: `/blog/${p.slug}` });
      for (const tag of p.tags || []) {
        map.push({ keyword: tag, href: `/blog/${p.slug}` });
      }
    }
    return map;
  } catch {
    return [];
  }
}

export default async function BlogPost({ params }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const [related, linkMap] = await Promise.all([getRelated(post), buildInternalLinkMap(post.slug)]);

  const category = siteConfig.categories.find((c) => c.slug === post.category);
  const html = autoInternalLinks(renderMarkdown(post.content), linkMap);

  const schema = articleSchema(post);
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', href: '/' },
    { name: category?.name || 'Blog', href: `/category/${post.category}` },
    { name: post.title, href: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <article className="container-prose py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span className="mx-2">/</span>
          {category && (
            <>
              <Link href={`/category/${category.slug}`} className="hover:text-accent">{category.name}</Link>
              <span className="mx-2">/</span>
            </>
          )}
          <span className="text-ink-700 dark:text-ink-300 line-clamp-1">{post.title}</span>
        </nav>

        {/* Header */}
        <header className="mt-6">
          {category && (
            <Link href={`/category/${category.slug}`} className="badge-accent">
              {category.name}
            </Link>
          )}
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-xl text-ink-500 leading-relaxed">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-ink-200 py-4 dark:border-ink-800">
            <div className="text-sm text-ink-500">
              <span className="font-medium text-ink-700 dark:text-ink-200">{post.author}</span>
              <span className="mx-2">·</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span className="mx-2">·</span>
              <span>{getReadingTime(post.content)}</span>
            </div>
            <ShareButtons url={`/blog/${post.slug}`} title={post.title} />
          </div>
        </header>

        {/* Cover */}
        {post.coverImage && (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>
        )}

        {/* Top in-article ad */}
        <div className="mt-8">
          <AdUnit slot="2345678901" format="fluid" layout="in-article" />
        </div>

        {/* Body */}
        <div
          className="prose-article mt-8"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {/* Affiliate block */}
        {post.affiliateLinks?.length > 0 && (
          <aside className="mt-10 card p-6">
            <h3 className="font-display text-lg font-bold">Where to watch / buy</h3>
            <p className="mt-1 text-xs text-ink-500">
              Affiliate disclosure: we earn a commission on qualifying purchases.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {post.affiliateLinks.map((a, i) => (
                <li key={i}>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-ink-200 px-4 py-3 text-sm font-medium hover:border-accent hover:text-accent dark:border-ink-700"
                  >
                    <span>{a.label}</span>
                    {a.provider && <span className="text-xs text-ink-400">{a.provider}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Bottom in-article ad */}
        <div className="mt-12">
          <AdUnit slot="3456789012" format="fluid" layout="in-article" />
        </div>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`} className="badge">
                #{tag}
              </Link>
            ))}
          </div>
        )}

        {/* Share again */}
        <div className="mt-8 flex justify-center">
          <ShareButtons url={`/blog/${post.slug}`} title={post.title} />
        </div>

        {/* Newsletter CTA */}
        <div className="mt-12">
          <Newsletter />
        </div>

        {/* Related */}
        <RelatedPosts posts={related} />

        {/* Comments */}
        <Comments slug={post.slug} />
      </article>
    </>
  );
}
