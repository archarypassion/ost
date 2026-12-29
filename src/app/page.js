import HomeClient from '@/components/HomeClient';
import { SITE_NAME, TOOLS, getSiteUrl } from '@/lib/tools-catalog';
import { getDatabaseStats } from '@/lib/database';

const dirStats = getDatabaseStats();

export const metadata = {
  title: {
    absolute: `Free SEO Tools, Web Diagnostics & Open Source Directory · ${SITE_NAME}`,
  },
  description: `Run ${TOOLS.length} free SEO, SSL, DNS, and developer utilities online with zero sign-up — plus browse ${dirStats.totalTools} curated open-source self-hosted alternatives.`,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `Free SEO Tools & Open Source Software Directory · ${SITE_NAME}`,
    description: `Audit indexation, on-page SEO, SSL, schema, and DNS instantly — and explore ${dirStats.totalTools} open-source alternatives to commercial SaaS.`,
    url: getSiteUrl(),
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Free SEO Tools & Open Source Directory · ${SITE_NAME}`,
    description: `${TOOLS.length} instant SEO & web utilities + ${dirStats.totalTools} open-source software guides.`,
    images: ['/opengraph-image'],
  },
};

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: siteUrl,
        description: metadata.description,
      },
      {
        '@type': 'Organization',
        name: SITE_NAME,
        url: siteUrl,
        email: 'sourabhmalame@gmail.com',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
