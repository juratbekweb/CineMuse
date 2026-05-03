import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/config';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: `How ${siteConfig.name} collects and handles your data.`,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="container-prose py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-ink-500">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <div className="prose-article mt-8">
        <p>
          {siteConfig.name} ("we", "our") respects your privacy. This page explains what data we collect and how it's used.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li><strong>Analytics data</strong> via Google Analytics (anonymized IP, page views, device type).</li>
          <li><strong>Email address</strong> if you subscribe to our newsletter.</li>
          <li><strong>Comment data</strong> (name and message) if you leave a comment.</li>
        </ul>

        <h2>Cookies & advertising</h2>
        <p>
          We use Google AdSense, which uses cookies to serve personalized ads based on your visits to our site
          and other sites. You can opt out of personalized advertising by visiting{' '}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">Google Ad Settings</a>.
        </p>

        <h2>Affiliate links</h2>
        <p>
          Some outbound links are affiliate links. We may earn a commission on qualifying purchases at no extra cost to you.
        </p>

        <h2>Your rights</h2>
        <p>
          You can request deletion of your data (newsletter subscription, comments) by emailing{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>

        <h2>Third-party services</h2>
        <p>
          We use Google Analytics, Google AdSense, and our hosting provider (Vercel). Each has its own privacy policy.
        </p>
      </div>
    </div>
  );
}
