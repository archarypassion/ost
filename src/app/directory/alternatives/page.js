import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ALTERNATIVES_MATRIX } from '@/lib/database';
import { SITE_NAME, getSiteUrl } from '@/lib/tools-catalog';

export const metadata = {
  title: 'Open-Source Alternatives to Expensive SaaS & Proprietary Software',
  description:
    'Compare top proprietary software (Figma, Notion, Zapier, Firebase, OpenAI, Datadog, 1Password) against free, self-hosted open-source alternatives with estimated annual savings.',
  alternates: { canonical: '/directory/alternatives' },
  openGraph: {
    title: `Open-Source Alternatives Index · ${SITE_NAME}`,
    description:
      'Side-by-side proprietary vs. open-source software matrix with cost savings and self-hosting links.',
    url: `${getSiteUrl()}/directory/alternatives`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `Open-Source Alternatives · ${SITE_NAME}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Open-Source Alternatives Index · ${SITE_NAME}`,
    description:
      'Side-by-side proprietary vs. open-source software matrix with cost savings and self-hosting links.',
    images: ['/opengraph-image'],
  },
};

export default function AlternativesPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/directory/alternatives`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: 'Open-Source Alternatives to Proprietary Software',
        url: pageUrl,
        numberOfItems: ALTERNATIVES_MATRIX.length,
        itemListElement: ALTERNATIVES_MATRIX.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${item.openSourceHero} (Alternative to ${item.proprietary})`,
          url: `${siteUrl}/directory/${item.heroSlug}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Directory', item: `${siteUrl}/directory` },
          { '@type': 'ListItem', position: 3, name: 'SaaS Alternatives', item: pageUrl },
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

      <div className="g-tool-page" style={{ maxWidth: '1160px' }}>
        <nav className="g-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/directory">Directory</Link>
          <span>/</span>
          <span style={{ color: 'var(--g-text-primary)', fontWeight: 600 }}>
            SaaS Alternatives
          </span>
        </nav>

        <header className="g-detail-header">
          <h1 className="g-detail-h1">
            Open-Source Alternatives to Proprietary Software
          </h1>
          <p className="g-detail-lead">
            Escape recurring SaaS pricing and vendor lock-in. Below is our side-by-side comparison
            of commercial platforms and the open-source replacements you can self-host today.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/directory" className="g-card-btn-primary">
              Browse Full Open Source Directory
            </Link>
            <Link href="/tools/on-page-seo" className="g-card-btn-secondary">
              Free Online SEO Tools
            </Link>
          </div>
        </header>

        <div className="db-migration-grid" style={{ padding: 0, margin: '0 0 36px' }}>
          {ALTERNATIVES_MATRIX.map((item) => (
            <article key={item.proprietary} className="db-migration-card">
              <div>
                <div className="db-migration-vs">
                  <div className="db-prop-side">
                    <div className="db-prop-name">{item.proprietary}</div>
                    <div className="db-prop-cost">{item.pricing}</div>
                  </div>
                  <div className="db-arrow-separator">➔</div>
                  <div className="db-oss-side">
                    <div className="db-oss-name">{item.openSourceHero}</div>
                    <div className="db-oss-cost">100% Free &amp; Open</div>
                  </div>
                </div>

                <span
                  style={{
                    fontSize: '0.78rem',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    color: 'var(--g-text-muted)',
                  }}
                >
                  {item.category}
                </span>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--g-text-secondary)',
                    lineHeight: '1.55',
                    margin: '10px 0 16px',
                  }}
                >
                  {item.whySwitch}
                </p>
              </div>

              <div
                style={{
                  paddingTop: '12px',
                  borderTop: '1px solid var(--g-divider)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{ fontSize: '0.78rem', color: 'var(--g-green-text)', fontWeight: 700 }}
                >
                  Est. Savings: {item.savingsEstimate}
                </span>
                <Link
                  href={`/directory/${item.heroSlug}`}
                  className="g-card-btn-primary"
                  style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                >
                  <span>Explore {item.openSourceHero}</span>
                  <ChevronRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
