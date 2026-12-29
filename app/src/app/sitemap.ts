import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://pulse.alimaleki.eu', changeFrequency: 'monthly', priority: 1 },
    { url: 'https://pulse.alimaleki.eu/privacy', changeFrequency: 'yearly', priority: 0.3 },
  ];
}
