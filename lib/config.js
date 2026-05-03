export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'CineMuse',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://cinemuse.com',
  description:
    'Smart movie recommendations, honest reviews, and curated lists of the best films to stream tonight.',
  tagline: 'Films worth your time.',
  author: 'CineMuse Editorial',
  twitter: '@cinemuse',
  email: 'hello@cinemuse.com',
  keywords: [
    'movie recommendations',
    'best movies to watch',
    'film reviews',
    'what to watch tonight',
    'streaming recommendations',
    'top 10 movies',
    'movie lists',
  ],
  navigation: [
    { name: 'Home', href: '/' },
    { name: 'Reviews', href: '/category/reviews' },
    { name: 'Top 10', href: '/category/top-10' },
    { name: 'Predictions', href: '/category/predictions' },
    { name: 'News', href: '/category/news' },
    { name: 'About', href: '/about' },
  ],
  categories: [
    { slug: 'reviews', name: 'Reviews', description: 'In-depth movie reviews and critical analysis.' },
    { slug: 'top-10', name: 'Top 10 Lists', description: 'Curated rankings of the best films across every genre.' },
    { slug: 'predictions', name: 'Predictions', description: 'Awards forecasts, box office predictions, and what to expect next.' },
    { slug: 'news', name: 'News', description: 'Latest film industry news, casting updates, and release dates.' },
    { slug: 'guides', name: 'Streaming Guides', description: 'What to watch on Netflix, Prime, Disney+, and more.' },
  ],
};

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '';
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';
