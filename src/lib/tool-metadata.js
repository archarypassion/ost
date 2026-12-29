import { getToolBySlug, getSiteUrl, SITE_NAME } from '@/lib/tools-catalog';

function buildSearchTitle(toolName) {
  const lower = toolName.toLowerCase();
  if (lower.startsWith('free ')) return toolName;
  if (toolName.length <= 28 && !lower.includes('online')) {
    return `Free ${toolName} Online`;
  }
  return `Free ${toolName}`;
}

/**
 * Build Next.js Metadata for a tool page (/tools/[slug]).
 * @param {string} slug
 */
export function buildToolMetadata(slug) {
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const description = tool.metaDescription || tool.description;
  const title = buildSearchTitle(tool.name);
  const path = `/tools/${slug}`;
  const url = `${getSiteUrl()}${path}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      url,
      type: 'website',
      siteName: SITE_NAME,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${title} · ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${SITE_NAME}`,
      description,
      images: ['/opengraph-image'],
    },
  };
}

/**
 * Build WebApplication + BreadcrumbList JSON-LD for a live tool page (/tools/[slug]).
 * @param {string} slug
 */
export function buildToolJsonLd(slug) {
  const tool = getToolBySlug(slug);
  if (!tool) return null;

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/tools/${slug}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: tool.name,
        description: tool.metaDescription || tool.description,
        url: pageUrl,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        browserRequirements: 'Requires JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: tool.group,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: tool.group, item: `${siteUrl}/#tools` },
          { '@type': 'ListItem', position: 3, name: tool.name, item: pageUrl },
        ],
      },
    ],
  };
}
