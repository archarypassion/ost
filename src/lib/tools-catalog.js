import {
  AI_TOOLS,
  AI_SECTORS,
  AI_ALTERNATIVES_MATRIX,
  AI_CURATED_STACKS,
  getAllAiTools,
  getAiToolBySlug,
  getAiToolsBySector,
  getPopulatedAiSectors,
  getSectorBySlug,
  getAiDirectoryStats,
  searchAiTools,
} from './ai-tools';

export const SITE_NAME = 'opensourcetools.online';
export const SITE_URL = 'https://www.opensourcetools.online';
export const SITE_TAGLINE =
  '50 Detailed Open-Source AI Tools, Hugging Face Projects & Self-Hosted Alternatives';

export const CONTACT_EMAIL = 'sourabhmalame@gmail.com';
export const LEGAL_LAST_UPDATED = 'December 29, 2026';

export const STATIC_PAGES = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/sectors', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/alternatives', priority: 0.85, changeFrequency: 'weekly' },
  { path: '/stacks', priority: 0.85, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/disclaimer', priority: 0.3, changeFrequency: 'yearly' },
];

export {
  AI_TOOLS,
  AI_SECTORS,
  AI_ALTERNATIVES_MATRIX,
  AI_CURATED_STACKS,
  getAllAiTools,
  getAiToolBySlug,
  getAiToolsBySector,
  getPopulatedAiSectors,
  getSectorBySlug,
  getAiDirectoryStats,
  searchAiTools,
};

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL.replace(/\/$/, '')}`;
  return SITE_URL;
}
