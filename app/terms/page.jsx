import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/config';

export const metadata = buildMetadata({
  title: 'Terms of Use',
  description: `Terms and conditions for using ${siteConfig.name}.`,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="container-prose py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight">Terms of Use</h1>
      <p className="mt-2 text-sm text-ink-500">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <div className="prose-article mt-8">
        <p>By accessing {siteConfig.name}, you agree to the following terms.</p>

        <h2>Content</h2>
        <p>
          All editorial content is © {new Date().getFullYear()} {siteConfig.name}. You may share excerpts with attribution and a link back. Republication of full articles is not permitted without written consent.
        </p>

        <h2>Comments</h2>
        <p>
          You retain ownership of comments you post but grant us a license to display them. We may remove any comment that is spam, abusive, or violates the law.
        </p>

        <h2>Disclaimer</h2>
        <p>
          Reviews and recommendations represent the opinions of the author(s). We provide no guarantee of accuracy, completeness, or fitness for a particular purpose.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          {siteConfig.name} is not liable for any direct or indirect damages arising from use of the site or its content.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms. Continued use of the site constitutes acceptance of the updated terms.
        </p>
      </div>
    </div>
  );
}
