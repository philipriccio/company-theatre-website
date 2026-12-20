import { MetadataRoute } from 'next';
import { getAllProductions } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://companytheatre.ca';
  const productions = getAllProductions();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/support`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];

  // Dynamic production pages
  const productionPages: MetadataRoute.Sitemap = productions.map((production) => ({
    url: production.id === "jackpot-twins" ? `${baseUrl}/jackpot-twins` : `${baseUrl}/show/${production.id}`,
    ...(production.id === 'jackpot-twins' ? {lastModified: '2026-12-20'} : {}),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...productionPages];
}
