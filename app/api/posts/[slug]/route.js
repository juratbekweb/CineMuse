import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { requireAdmin } from '@/lib/auth';
import { makeSlug, makeExcerpt } from '@/lib/utils';
import mongoose from 'mongoose';

async function findByIdOrSlug(idOrSlug) {
  if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
    return Post.findById(idOrSlug);
  }
  return Post.findOne({ slug: idOrSlug });
}

export async function GET(_req, { params }) {
  try {
    await dbConnect();
    const post = await findByIdOrSlug(params.slug);
    if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ post });
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  const user = requireAdmin();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await dbConnect();
    const post = await findByIdOrSlug(params.slug);
    if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const body = await req.json();
    if (body.title) post.title = body.title;
    if (body.slug) {
      const newSlug = makeSlug(body.slug);
      if (newSlug !== post.slug) {
        const exists = await Post.findOne({ slug: newSlug, _id: { $ne: post._id } });
        if (exists) return NextResponse.json({ error: 'Slug already in use' }, { status: 409 });
        post.slug = newSlug;
      }
    }
    if (body.content !== undefined) {
      post.content = body.content;
      if (!body.excerpt) post.excerpt = makeExcerpt(body.content);
    }
    if (body.excerpt !== undefined) post.excerpt = body.excerpt;
    if (body.coverImage !== undefined) post.coverImage = body.coverImage;
    if (body.category !== undefined) post.category = body.category;
    if (body.tags !== undefined) post.tags = body.tags;
    if (body.author !== undefined) post.author = body.author;
    if (body.metaTitle !== undefined) post.metaTitle = body.metaTitle;
    if (body.metaDescription !== undefined) post.metaDescription = body.metaDescription;
    if (body.keywords !== undefined) post.keywords = body.keywords;
    if (body.affiliateLinks !== undefined) post.affiliateLinks = body.affiliateLinks;
    if (body.featured !== undefined) post.featured = body.featured;
    if (body.trending !== undefined) post.trending = body.trending;
    if (body.published !== undefined) post.published = body.published;
    if (body.publishedAt) post.publishedAt = new Date(body.publishedAt);

    await post.save();
    return NextResponse.json({ post });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  const user = requireAdmin();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await dbConnect();
    const post = await findByIdOrSlug(params.slug);
    if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    await post.deleteOne();
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
