import type { MetadataRoute } from 'next';
import portfolioData from '@/data/portfolio.json';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/projects', '/experiments', ...portfolioData.experiments.map((e) => `/experiments/${e.slug}`)];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
