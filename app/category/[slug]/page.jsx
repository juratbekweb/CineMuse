import { notFound } from 'next/navigation';
import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { PostCard } from '@/components/PostCard';
import { AdUnit } from '@/components/AdUnit';
import { siteConfig } from '@/lib/config';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';

export const revalidate = 600;

export async function generateMetadata({ params }) {
  const cat = siteConfig.categories.find((c) => c.slug === params.slug);
  if (!cat) return {};
  return buildMetadata({
    title: `${cat.name} — Movie ${cat.name}`,
    description: cat.description,
    path: `/category/${cat.slug}`,
    keywords: [cat.name.toLowerCase(), `movie ${cat.name.toLowerCase()}`],
  });
}

export async function generateStaticParams() {
  return siteConfig.categories.map((c) => ({ slug: c.slug }));
}

async function getPosts(slug) {
  try {
    await dbConnect();
    const posts = await Post.find({ published: true, category: slug })
      .sort({ publishedAt: -1 })
      .limit(40)
      .lean();
    return posts.map((p) => ({
      ...p,
      _id: String(p._id),
      publishedAt: p.publishedAt?.toString(),
    }));
  } catch {
    return [];
  }
}

export default async function CategoryPage({ params }) {
  const cat = siteConfig.categories.find((c) => c.slug === params.slug);
  if (!cat) notFound();
  const posts = await getPosts(params.slug);

  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', href: '/' },
    { name: cat.name, href: `/category/${cat.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <div className="container-wide py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
          <a href="/" className="hover:text-accent">Home</a>
          <span className="mx-2">/</span>
          <span className="text-ink-700 dark:text-ink-300">{cat.name}</span>
        </nav>

        <header className="mt-6 max-w-3xl">
          <span className="badge-accent">Category</span>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
            {cat.name}
          </h1>
          <p className="mt-3 text-lg text-ink-500">{cat.description}</p>
        </header>

        <div className="mt-10">
          <AdUnit slot="1234567890" />
        </div>

        {posts.length ? (
          <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <PostCard key={p.slug} post={p} priority={i < 3} />
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center text-ink-500">
            No posts in this category yet. Check back soon.
          </div>
        )}
      </div>
    </>
  );
}
