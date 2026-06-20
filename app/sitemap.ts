import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.berivelgroup.ci';
  return [
    {
      url: base,
      lastModified: new Date('2026-06-12'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
