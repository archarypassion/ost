import {
  getAllAiTools,
  getPopulatedAiSectors,
  STATIC_PAGES,
  getSiteUrl,
} from '@/lib/tools-catalog';

export default function sitemap() {
  const base = getSiteUrl();
  const lastModified = new Date();

  const staticEntries = STATIC_PAGES.map((p) => ({
    url: `${base}${p.path === '/' ? '' : p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  const sectorEntries = getPopulatedAiSectors().map((sec) => ({
    url: `${base}/sectors/${sec.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const toolEntries = getAllAiTools().map((tool) => ({
    url: `${base}/tools/${tool.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticEntries, ...sectorEntries, ...toolEntries];
}
