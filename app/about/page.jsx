import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/config';

export const metadata = buildMetadata({
  title: 'About',
  description: `Learn more about ${siteConfig.name} — our mission, editorial standards, and the team.`,
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="container-prose py-16">
      <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
        About {siteConfig.name}
      </h1>
      <p className="mt-4 text-xl text-ink-500">{siteConfig.tagline}</p>

      <div className="prose-article mt-10">
        <p>
          {siteConfig.name} is an independent film publication built for one purpose: to help you find
          films that are actually worth your time. No clickbait, no algorithm-chasing — just honest
          recommendations from people who watch a lot of movies.
        </p>

        <h2>What we cover</h2>
        <p>
          We publish reviews, ranked lists, streaming guides, and awards predictions. Whether you're
          deciding what to watch tonight or looking for a deep cut for the weekend, we've got you covered.
        </p>

        <h2>Editorial standards</h2>
        <ul>
          <li>Every review is written after watching the full film.</li>
          <li>We disclose any affiliate relationships clearly.</li>
          <li>We accept no payment for positive coverage.</li>
          <li>Errors get corrected publicly, with a note.</li>
        </ul>

        <h2>Affiliate disclosure</h2>
        <p>
          Some links on {siteConfig.name} are affiliate links. If you click through and make a purchase
          or sign up for a service, we may earn a small commission — at no extra cost to you. This helps
          keep the site free and ad-supported in a way that doesn't compromise our editorial.
        </p>

        <h2>Get in touch</h2>
        <p>
          Tips, corrections, or partnership inquiries: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </div>
    </div>
  );
}
