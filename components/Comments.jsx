'use client';

import { useEffect, useState } from 'react';
import { formatDateShort } from '@/lib/utils';

export function Comments({ slug }) {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      const r = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`);
      const data = await r.json();
      setComments(data.comments || []);
    } catch {}
  }

  useEffect(() => { load(); }, [slug]);

  async function onSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !body.trim()) return;
    setLoading(true);
    try {
      const r = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, name, body }),
      });
      if (r.ok) {
        setName('');
        setBody('');
        await load();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="comments" className="mt-16 border-t border-ink-200 pt-10 dark:border-ink-800">
      <h2 className="font-display text-2xl font-bold">Comments ({comments.length})</h2>

      <form onSubmit={onSubmit} className="mt-6 space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          maxLength={80}
          className="input"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Share your thoughts…"
          rows={3}
          maxLength={2000}
          className="input resize-y"
        />
        <button disabled={loading} className="btn-primary">
          {loading ? 'Posting…' : 'Post comment'}
        </button>
      </form>

      <ul className="mt-8 space-y-6">
        {comments.map((c) => (
          <li key={c._id} className="border-l-2 border-ink-200 pl-4 dark:border-ink-700">
            <p className="text-sm font-semibold">{c.name}</p>
            <p className="text-xs text-ink-500">{formatDateShort(c.createdAt)}</p>
            <p className="mt-1 text-sm whitespace-pre-line">{c.body}</p>
          </li>
        ))}
        {!comments.length && (
          <li className="text-sm text-ink-500">No comments yet — be the first.</li>
        )}
      </ul>
    </section>
  );
}
