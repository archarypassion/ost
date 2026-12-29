import { getAiToolBySlug, getSiteUrl, SITE_NAME } from '@/lib/tools-catalog';

export function buildAiToolMetadata(slug) {
  const tool = getAiToolBySlug(slug);
  if (!tool) return { title: 'AI Tool Not Found' };

  const path = `/tools/${tool.slug}`;
  const url = `${getSiteUrl()}${path}`;
  const title = `${tool.name} — Open-Source AI Guide, Install & Hugging Face Specs`;
  const description = `${tool.name} (${tool.license}): ${tool.tagline} Hardware VRAM specs, Hugging Face integration, install & Docker commands, quickstart code, and trade-offs.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${tool.name} · ${SITE_NAME}`,
      description,
      url,
      type: 'article',
      siteName: SITE_NAME,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${tool.name} · ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.name} · ${SITE_NAME}`,
      description: tool.tagline,
      images: ['/opengraph-image'],
    },
  };
}

export function buildAiToolJsonLd(tool) {
  if (!tool) return null;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/tools/${tool.slug}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: tool.sector,
        operatingSystem: tool.deployment.join(', '),
        softwareVersion: `Released ${tool.releaseYear}`,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: tool.shortDescription,
        license: tool.license,
        url: pageUrl,
        sameAs: [tool.website, tool.githubRepo, tool.huggingfaceUrl].filter(Boolean),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: tool.sector,
            item: `${siteUrl}/sectors/${tool.sectorSlug}`,
          },
          { '@type': 'ListItem', position: 3, name: tool.name, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: (tool.faqs || []).map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };
}
