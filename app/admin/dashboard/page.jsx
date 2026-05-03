import Link from 'next/link';
import { redirect } from 'next/navigation';
import { dbConnect } from '@/lib/db';
import Post from '@/models/Post';
import { requireAdmin } from '@/lib/auth';
import { formatDateShort } from '@/lib/utils';
import { DeleteButton } from '@/components/admin/DeleteButton';
import { LogoutButton } from '@/components/admin/LogoutButton';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const user = requireAdmin();
  if (!user) redirect('/admin/login');

  await dbConnect();
  const posts = await Post.find({}).sort({ createdAt: -1 }).limit(100).lean();

  return (
    <div className="container-wide py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Admin · Posts</h1>
          <p className="mt-1 text-sm text-ink-500">Signed in as {user.email}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/new" className="btn-primary">
            <Plus className="h-4 w-4 mr-1" /> New post
          </Link>
          <LogoutButton />
        </div>
      </div>

      <div className="mt-8 card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-left text-xs uppercase tracking-wider text-ink-500 dark:bg-ink-900">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3">Views</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p._id.toString()} className="border-t border-ink-200 dark:border-ink-800">
                <td className="px-4 py-3">
                  <Link href={`/blog/${p.slug}`} className="font-medium hover:text-accent line-clamp-1">
                    {p.title}
                  </Link>
                  <p className="text-xs text-ink-500">/{p.slug}</p>
                </td>
                <td className="px-4 py-3 text-ink-500">{p.category}</td>
                <td className="px-4 py-3">
                  {p.published ? (
                    <span className="badge-accent">Live</span>
                  ) : (
                    <span className="badge">Draft</span>
                  )}
                  {p.featured && <span className="badge ml-1">Featured</span>}
                  {p.trending && <span className="badge ml-1">Trending</span>}
                </td>
                <td className="px-4 py-3 text-ink-500">{formatDateShort(p.publishedAt)}</td>
                <td className="px-4 py-3 text-ink-500">{p.views}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/edit/${p._id.toString()}`} className="btn-ghost text-xs">
                      Edit
                    </Link>
                    <DeleteButton id={p._id.toString()} />
                  </div>
                </td>
              </tr>
            ))}
            {!posts.length && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-ink-500">
                  No posts yet. Click "New post" to publish your first article.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
