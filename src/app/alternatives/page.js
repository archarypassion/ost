import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import LandingSiteNav from '@/components/LandingSiteNav';
import LandingSiteFooter from '@/components/LandingSiteFooter';
import { AI_ALTERNATIVES_MATRIX, getSiteUrl, SITE_NAME } from '@/lib/tools-catalog';

export const metadata = {
  title: 'Open-Source AI Alternatives to OpenAI, Midjourney, Cursor & ElevenLabs',
  description:
    'Side-by-side comparison of proprietary AI subscriptions (ChatGPT Plus, OpenAI API, Cursor, Midjourney, Runway, ElevenLabs, Pinecone, LangSmith) and their top open-source alternatives.',
  alternates: { canonical: '/alternatives' },
  openGraph: {
    title: `Open-Source AI Alternatives · ${SITE_NAME}`,
    description:
      'Compare commercial AI SaaS products against private, self-hosted open-source AI alternatives.',
    url: `${getSiteUrl()}/alternatives`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Open-Source AI Alternatives · ${SITE_NAME}`,
    description: 'Compare paid AI platforms vs self-hosted open-source AI tools.',
    images: ['/opengraph-image'],
  },
};

export default function AlternativesPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/alternatives`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: 'Open-Source AI Alternatives Matrix',
        url: pageUrl,
        numberOfItems: AI_ALTERNATIVES_MATRIX.length,
        itemListElement: AI_ALTERNATIVES_MATRIX.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${item.openSourceHero} vs ${item.proprietary}`,
          url: `${siteUrl}/tools/${item.heroSlug}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'AI Alternatives', item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="landing-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <LandingSiteNav />

      <div className="ai-detail-page" style={{ maxWidth: '1160px' }}>
        <nav className="ai-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">50 Open-Source AI Tools</Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>AI Alternatives</span>
        </nav>

        <header className="ai-detail-header">
          <h1 className="ai-detail-h1">
            Open-Source AI Alternatives to Proprietary AI Platforms
          </h1>
          <p className="ai-detail-lead">
            Compare closed AI subscriptions and APIs against self-hosted open-source AI stacks —
            including why teams switch and the honest hardware trade-offs.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/" className="ai-btn-primary">
              Browse All 50 AI Tools
            </Link>
            <Link href="/stacks" className="ai-btn-secondary">
              View Curated AI Blueprints
            </Link>
          </div>
        </header>

        <div className="ai-two-col-grid" style={{ marginTop: 0 }}>
          {AI_ALTERNATIVES_MATRIX.map((item) => (
            <article key={item.proprietary} className="ai-panel">
              <div>
                <div className="ai-vs-row">
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--ai-red-text)' }}>
                      {item.proprietary}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {item.category}
                    </div>
                  </div>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>➔</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: 'var(--ai-green-text)' }}>
                      {item.openSourceHero}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ai-green)' }}>
                      Open Source
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                  {item.whySwitch}
                </p>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
                  <strong>Trade-off:</strong> {item.tradeOff}
                </p>
              </div>

              <Link
                href={`/tools/${item.heroSlug}`}
                className="ai-btn-primary"
                style={{ width: 'fit-content' }}
              >
                <span>Explore {item.openSourceHero}</span>
                <ChevronRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>

      <LandingSiteFooter />
    </div>
  );
}
