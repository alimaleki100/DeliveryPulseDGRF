import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://pulse.alimaleki.cz', changeFrequency: 'monthly', priority: 1 },
    { url: 'https://pulse.alimaleki.cz/privacy', changeFrequency: 'yearly', priority: 0.3 },
  ];
}
