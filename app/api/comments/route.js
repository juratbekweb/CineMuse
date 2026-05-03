import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Comment from '@/models/Comment';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get('slug');
    if (!slug) return NextResponse.json({ comments: [] });
    await dbConnect();
    const comments = await Comment.find({ postSlug: slug, approved: true })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    return NextResponse.json({ comments });
  } catch {
    return NextResponse.json({ comments: [] });
  }
}

export async function POST(req) {
  try {
    const { slug, name, body } = await req.json();
    if (!slug || !name || !body) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }
    if (name.length > 80 || body.length > 2000) {
      return NextResponse.json({ error: 'Too long' }, { status: 400 });
    }
    await dbConnect();
    const comment = await Comment.create({
      postSlug: slug,
      name: name.trim(),
      body: body.trim(),
      approved: true, // toggle to false if you want manual moderation
    });
    return NextResponse.json({ comment });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
