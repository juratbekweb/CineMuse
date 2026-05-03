'use client';

import { useState } from 'react';

export function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function update(k) {
    return (e) => setForm({ ...form, [k]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    // Wire up to your email service (e.g. Resend, SendGrid, /api/contact route).
    await new Promise((r) => setTimeout(r, 600));
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 md:p-8 space-y-4">
      <h2 className="font-display text-2xl font-bold">Send a message</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className="input" placeholder="Name" required value={form.name} onChange={update('name')} />
        <input className="input" type="email" placeholder="Email" required value={form.email} onChange={update('email')} />
      </div>
      <input className="input" placeholder="Subject" required value={form.subject} onChange={update('subject')} />
      <textarea className="input resize-y" rows={6} placeholder="Message" required value={form.message} onChange={update('message')} />
      <button disabled={status === 'loading'} className="btn-primary">
        {status === 'loading' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'success' && (
        <p className="text-sm text-green-600 dark:text-green-400">Thanks! We'll be in touch.</p>
      )}
    </form>
  );
}
