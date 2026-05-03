import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { siteConfig } from '@/lib/config';

export const revalidate = 3600;

function escape(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  let posts = [];
  try {
    await dbConnect();
    posts = await Post.find({ published: true }).sort({ publishedAt: -1 }).limit(30).lean();
  } catch {}

  const items = posts
    .map(
      (p) => `<item>
  <title>${escape(p.title)}</title>
  <link>${siteConfig.url}/blog/${p.slug}</link>
  <guid>${siteConfig.url}/blog/${p.slug}</guid>
  <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>
  <description>${escape(p.excerpt)}</description>
</item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${escape(siteConfig.name)}</title>
  <link>${siteConfig.url}</link>
  <description>${escape(siteConfig.description)}</description>
  <language>en-us</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
