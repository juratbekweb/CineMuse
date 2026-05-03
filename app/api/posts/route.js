import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { requireAdmin } from '@/lib/auth';
import { makeSlug, makeExcerpt } from '@/lib/utils';

export async function GET(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 100);
    const page = Math.max(parseInt(searchParams.get('page') || '1'), 1);
    const category = searchParams.get('category');
    const filter = { published: true };
    if (category) filter.category = category;
    const posts = await Post.find(filter)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
    const total = await Post.countDocuments(filter);
    return NextResponse.json({ posts, total, page, limit });
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req) {
  const user = requireAdmin();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await dbConnect();
    const body = await req.json();
    const slug = body.slug ? makeSlug(body.slug) : makeSlug(body.title);
    const exists = await Post.findOne({ slug });
    if (exists) return NextResponse.json({ error: 'Slug already in use' }, { status: 409 });

    const excerpt = body.excerpt || makeExcerpt(body.content);
    const post = await Post.create({
      title: body.title,
      slug,
      excerpt,
      content: body.content,
      coverImage: body.coverImage || '',
      category: body.category || 'reviews',
      tags: body.tags || [],
      author: body.author || user.name || 'CineMuse Editorial',
      metaTitle: body.metaTitle || '',
      metaDescription: body.metaDescription || excerpt,
      keywords: body.keywords || [],
      affiliateLinks: body.affiliateLinks || [],
      featured: !!body.featured,
      trending: !!body.trending,
      published: body.published !== false,
      publishedAt: body.publishedAt ? new Date(body.publishedAt) : new Date(),
    });
    return NextResponse.json({ post });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
