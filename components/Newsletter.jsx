'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';

export function Newsletter({ compact = false }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  async function onSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    // Hook this up to your provider (ConvertKit, Mailchimp, Buttondown, etc.)
    await new Promise((r) => setTimeout(r, 600));
    setStatus('success');
    setEmail('');
  }

  return (
    <div className={`card p-6 ${compact ? '' : 'md:p-8'}`}>
      <div className="flex items-center gap-2 text-accent">
        <Mail className="h-5 w-5" />
        <span className="text-xs font-bold uppercase tracking-wider">Newsletter</span>
      </div>
      <h3 className="mt-2 font-display text-xl font-bold">The Weekly Reel</h3>
      <p className="mt-1 text-sm text-ink-500">
        Hand-picked films, fresh reviews, and what's worth streaming this weekend. Free, every Friday.
      </p>
      <form onSubmit={onSubmit} className="mt-4 flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="input flex-1"
          aria-label="Email"
        />
        <button type="submit" disabled={status === 'loading'} className="btn-primary">
          {status === 'loading' ? 'Joining…' : 'Subscribe'}
        </button>
      </form>
      {status === 'success' && (
        <p className="mt-2 text-sm text-green-600 dark:text-green-400">You're in. Check your inbox.</p>
      )}
    </div>
  );
}
