'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function DeleteButton({ id }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onDelete() {
    if (!confirm('Delete this post permanently?')) return;
    setLoading(true);
    const r = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    setLoading(false);
    if (r.ok) router.refresh();
    else alert('Failed to delete');
  }

  return (
    <button onClick={onDelete} disabled={loading} className="btn-ghost text-xs text-accent">
      {loading ? '…' : 'Delete'}
    </button>
  );
}
