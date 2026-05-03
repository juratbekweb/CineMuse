import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/config';
import { ContactForm } from '@/components/ContactForm';
import { Mail, Twitter } from 'lucide-react';

export const metadata = buildMetadata({
  title: 'Contact',
  description: `Get in touch with the ${siteConfig.name} team.`,
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="container-prose py-16">
      <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">Contact</h1>
      <p className="mt-4 text-xl text-ink-500">
        Tips, corrections, partnership inquiries — we read everything.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <a href={`mailto:${siteConfig.email}`} className="card p-6 hover:border-accent transition-colors block">
          <Mail className="h-5 w-5 text-accent" />
          <p className="mt-3 text-sm text-ink-500">Email</p>
          <p className="font-medium">{siteConfig.email}</p>
        </a>
        <a href={`https://twitter.com/${siteConfig.twitter.replace('@', '')}`} target="_blank" rel="noopener" className="card p-6 hover:border-accent transition-colors block">
          <Twitter className="h-5 w-5 text-accent" />
          <p className="mt-3 text-sm text-ink-500">Twitter</p>
          <p className="font-medium">{siteConfig.twitter}</p>
        </a>
      </div>

      <div className="mt-10">
        <ContactForm />
      </div>
    </div>
  );
}
