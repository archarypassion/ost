import DirectoryExplorerClient from '@/components/DirectoryExplorerClient';
import { getDatabaseStats } from '@/lib/database';
import { SITE_NAME, getSiteUrl } from '@/lib/tools-catalog';

const stats = getDatabaseStats();

export const metadata = {
  title: `Open Source Software Directory (${stats.totalTools}+ Self-Hosted Alternatives)`,
  description: `Explore ${stats.totalTools} curated open-source tools across ${stats.totalSectors} tech sectors — local AI, DevOps, databases, analytics, and free self-hosted alternatives to expensive SaaS tools.`,
  alternates: { canonical: '/directory' },
  openGraph: {
    title: `Open Source Software Directory · ${SITE_NAME}`,
    description: `Browse ${stats.totalTools} open-source tools, Docker quickstarts, and SaaS migration comparisons.`,
    url: `${getSiteUrl()}/directory`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `Open Source Software Directory · ${SITE_NAME}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Open Source Software Directory · ${SITE_NAME}`,
    description: `Browse ${stats.totalTools} open-source tools, Docker quickstarts, and SaaS migration comparisons.`,
    images: ['/opengraph-image'],
  },
};

export default function DirectoryPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `Open Source Software Directory — ${SITE_NAME}`,
        description: metadata.description,
        url: `${siteUrl}/directory`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Directory', item: `${siteUrl}/directory` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DirectoryExplorerClient />
    </>
  );
}
