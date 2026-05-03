import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { PostForm } from '@/components/admin/PostForm';

export const dynamic = 'force-dynamic';

export default async function EditPostPage({ params }) {
  if (!requireAdmin()) redirect('/admin/login');

  await dbConnect();
  const post = await Post.findById(params.id).lean();
  if (!post) notFound();

  const initial = {
    ...post,
    _id: String(post._id),
    publishedAt: post.publishedAt?.toISOString(),
  };

  return (
    <div className="container-wide py-12">
      <Link href="/admin/dashboard" className="text-sm text-ink-500 hover:text-accent">
        ← Back to dashboard
      </Link>
      <h1 className="mt-2 font-display text-3xl font-bold">Edit post</h1>
      <p className="mt-1 text-sm text-ink-500">/{post.slug}</p>
      <div className="mt-8">
        <PostForm initial={initial} postId={params.id} />
      </div>
    </div>
  );
}
