import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-prose py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-accent">404</p>
      <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold tracking-tight">
        Lost in the credits.
      </h1>
      <p className="mt-4 text-ink-500">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link href="/" className="btn-primary mt-8">Back to homepage</Link>
    </div>
  );
}
