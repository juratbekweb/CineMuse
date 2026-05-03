'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { siteConfig } from '@/lib/config';

export function PostForm({ initial = {}, postId = null }) {
  const router = useRouter();

  const [form, setForm] = useState({
    title: initial.title || '',
    slug: initial.slug || '',
    excerpt: initial.excerpt || '',
    content: initial.content || '',
    coverImage: initial.coverImage || '',
    category: initial.category || 'reviews',
    tags: (initial.tags || []).join(', '),
    author: initial.author || '',
    metaTitle: initial.metaTitle || '',
    metaDescription: initial.metaDescription || '',
    keywords: (initial.keywords || []).join(', '),
    affiliateLinks: JSON.stringify(initial.affiliateLinks || [], null, 2),
    featured: !!initial.featured,
    trending: !!initial.trending,
    published: initial.published !== false,
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  function update(k) {
    return (e) => {
      const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      setForm({ ...form, [k]: v });
    };
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setErr('');

    let affiliateLinks = [];
    try {
      affiliateLinks = form.affiliateLinks ? JSON.parse(form.affiliateLinks) : [];
    } catch {
      setErr('Affiliate links must be valid JSON');
      setSaving(false);
      return;
    }

    const payload = {
      title: form.title,
      slug: form.slug,
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage,
      category: form.category,
      author: form.author,
      metaTitle: form.metaTitle,
      metaDescription: form.metaDescription,
      featured: form.featured,
      trending: form.trending,
      published: form.published,
      tags: form.tags.split(',').map((s) => s.trim()).filter(Boolean),
      keywords: form.keywords.split(',').map((s) => s.trim()).filter(Boolean),
      affiliateLinks,
    };

    const url = postId ? `/api/posts/${postId}` : '/api/posts';
    const method = postId ? 'PUT' : 'POST';

    try {
      const r = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || 'Failed to save');
      router.push('/admin/dashboard');
      router.refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-3">
      {/* Main column */}
      <div className="lg:col-span-2 space-y-4">
        <Field label="Title">
          <input className="input" required value={form.title} onChange={update('title')} placeholder="The 10 Best Sci-Fi Films of 2025" />
        </Field>

        <Field label="Slug" hint="Auto-generated from title if left blank.">
          <input className="input" value={form.slug} onChange={update('slug')} placeholder="best-sci-fi-films-2025" />
        </Field>

        <Field label="Excerpt" hint="Used as meta description fallback. Auto-generated if left blank.">
          <textarea className="input" rows={2} value={form.excerpt} onChange={update('excerpt')} maxLength={300} />
        </Field>

        <Field label="Content (Markdown)" hint="Supports Markdown + GFM. First mention of related post titles will be auto-linked.">
          <textarea className="input font-mono text-sm" rows={22} required value={form.content} onChange={update('content')} placeholder={'## Introduction\n\nWrite your article here…'} />
        </Field>

        <details className="card p-4">
          <summary className="cursor-pointer text-sm font-medium">SEO overrides</summary>
          <div className="mt-4 space-y-3">
            <Field label="Meta title (optional)">
              <input className="input" value={form.metaTitle} onChange={update('metaTitle')} maxLength={70} />
            </Field>
            <Field label="Meta description (optional)">
              <textarea className="input" rows={2} value={form.metaDescription} onChange={update('metaDescription')} maxLength={160} />
            </Field>
            <Field label="Keywords (comma-separated)">
              <input className="input" value={form.keywords} onChange={update('keywords')} />
            </Field>
          </div>
        </details>

        <details className="card p-4">
          <summary className="cursor-pointer text-sm font-medium">Affiliate links (JSON)</summary>
          <p className="mt-2 text-xs text-ink-500">
            Format: <code>{'[{"label":"Watch on Prime","url":"https://...","provider":"Amazon"}]'}</code>
          </p>
          <textarea
            className="input font-mono text-xs mt-2"
            rows={6}
            value={form.affiliateLinks}
            onChange={update('affiliateLinks')}
          />
        </details>
      </div>

      {/* Sidebar */}
      <aside className="space-y-4">
        <div className="card p-4 space-y-3">
          <Field label="Status">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.published} onChange={update('published')} />
              Published (visible on site)
            </label>
            <label className="flex items-center gap-2 text-sm mt-2">
              <input type="checkbox" checked={form.featured} onChange={update('featured')} />
              Featured (homepage hero)
            </label>
            <label className="flex items-center gap-2 text-sm mt-2">
              <input type="checkbox" checked={form.trending} onChange={update('trending')} />
              Trending (sidebar)
            </label>
          </Field>
        </div>

        <div className="card p-4 space-y-3">
          <Field label="Category">
            <select className="input" value={form.category} onChange={update('category')}>
              {siteConfig.categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Tags (comma-separated)">
            <input className="input" value={form.tags} onChange={update('tags')} placeholder="sci-fi, dune, ranked" />
          </Field>
          <Field label="Author">
            <input className="input" value={form.author} onChange={update('author')} placeholder="CineMuse Editorial" />
          </Field>
        </div>

        <div className="card p-4 space-y-3">
          <Field label="Cover image URL">
            <input className="input" value={form.coverImage} onChange={update('coverImage')} placeholder="https://images.unsplash.com/…" />
          </Field>
          {form.coverImage && (
            <img src={form.coverImage} alt="" className="rounded-lg w-full aspect-video object-cover" />
          )}
        </div>

        {err && <p className="text-sm text-accent">{err}</p>}

        <div className="flex gap-2">
          <button disabled={saving} type="submit" className="btn-primary flex-1">
            {saving ? 'Saving…' : postId ? 'Update post' : 'Publish post'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/dashboard')}
            className="btn-ghost"
          >
            Cancel
          </button>
        </div>
      </aside>
    </form>
  );
}

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-wider text-ink-500">{label}</span>
      {hint && <span className="block text-xs text-ink-400 mt-0.5">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
