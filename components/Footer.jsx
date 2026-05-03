import Link from 'next/link';
import { Film, Twitter, Mail, Rss } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50/50 dark:border-ink-800 dark:bg-ink-950">
      <div className="container-wide py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
              <Film className="h-6 w-6 text-accent" strokeWidth={2.5} />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-3 text-sm text-ink-500 max-w-md">{siteConfig.description}</p>
            <div className="mt-4 flex items-center gap-3">
              <a href={`https://twitter.com/${siteConfig.twitter.replace('@', '')}`} aria-label="Twitter" className="btn-ghost h-9 w-9 p-0">
                <Twitter className="h-4 w-4" />
              </a>
              <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="btn-ghost h-9 w-9 p-0">
                <Mail className="h-4 w-4" />
              </a>
              <a href="/rss.xml" aria-label="RSS" className="btn-ghost h-9 w-9 p-0">
                <Rss className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-500">Categories</h3>
            <ul className="mt-3 space-y-2">
              {siteConfig.categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="text-sm hover:text-accent">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-500">Site</h3>
            <ul className="mt-3 space-y-2">
              <li><Link href="/about" className="text-sm hover:text-accent">About</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-accent">Contact</Link></li>
              <li><Link href="/privacy" className="text-sm hover:text-accent">Privacy</Link></li>
              <li><Link href="/terms" className="text-sm hover:text-accent">Terms</Link></li>
              <li><Link href="/sitemap.xml" className="text-sm hover:text-accent">Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-ink-200 pt-6 text-xs text-ink-500 dark:border-ink-800 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Some links may be affiliate links. We may earn commission at no extra cost to you.</p>
        </div>
      </div>
    </footer>
  );
}
