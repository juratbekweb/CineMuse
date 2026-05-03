import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { siteConfig } from '@/lib/config';

export default async function sitemap() {
  const base = siteConfig.url;
  const staticUrls = [
    { url: base, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    ...siteConfig.categories.map((c) => ({
      url: `${base}/category/${c.slug}`,
      changeFrequency: 'daily',
      priority: 0.8,
    })),
  ];

  let postUrls = [];
  try {
    await dbConnect();
    const posts = await Post.find({ published: true }).select('slug updatedAt publishedAt').lean();
    postUrls = posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.updatedAt || p.publishedAt,
      changeFrequency: 'weekly',
      priority: 0.7,
    }));
  } catch {}

  return [...staticUrls, ...postUrls];
}
