import { redirect } from 'next/navigation';
import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { PostForm } from '@/components/admin/PostForm';

export const dynamic = 'force-dynamic';

export default function NewPostPage() {
  if (!requireAdmin()) redirect('/admin/login');
  return (
    <div className="container-wide py-12">
      <Link href="/admin/dashboard" className="text-sm text-ink-500 hover:text-accent">
        ← Back to dashboard
      </Link>
      <h1 className="mt-2 font-display text-3xl font-bold">New post</h1>
      <p className="mt-1 text-sm text-ink-500">Write in Markdown. SEO meta is auto-generated unless you override it.</p>
      <div className="mt-8">
        <PostForm />
      </div>
    </div>
  );
}
