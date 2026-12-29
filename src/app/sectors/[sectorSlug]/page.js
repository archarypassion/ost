import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, CheckCircle2, ChevronRight, Cpu } from 'lucide-react';
import LandingSiteNav from '@/components/LandingSiteNav';
import LandingSiteFooter from '@/components/LandingSiteFooter';
import {
  getPopulatedAiSectors,
  getSectorBySlug,
  getAiToolsBySector,
  getSiteUrl,
  SITE_NAME,
} from '@/lib/tools-catalog';

export function generateStaticParams() {
  return getPopulatedAiSectors().map((sec) => ({
    sectorSlug: sec.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { sectorSlug } = await params;
  const sector = getSectorBySlug(sectorSlug);
  const tools = getAiToolsBySector(sectorSlug);

  if (!sector || sector.slug === 'all' || tools.length === 0) {
    return { title: 'Sector Not Found' };
  }

  const path = `/sectors/${sector.slug}`;
  const title = `Best Open-Source ${sector.name} (${tools.length} Tools)`;
  const description = `${sector.description} Compare ${tools.length} open-source tools with Hugging Face integrations, licenses, hardware VRAM specs, and install guides.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      url: `${getSiteUrl()}${path}`,
      type: 'website',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${SITE_NAME}`,
      description,
      images: ['/opengraph-image'],
    },
  };
}

export default async function SectorDetailPage({ params }) {
  const { sectorSlug } = await params;
  const sector = getSectorBySlug(sectorSlug);
  const tools = getAiToolsBySector(sectorSlug);

  if (!sector || sector.slug === 'all' || tools.length === 0) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/sectors/${sector.slug}`;
  const otherSectors = getPopulatedAiSectors().filter((s) => s.slug !== sector.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `Open-Source ${sector.name}`,
        description: sector.description,
        url: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Sectors', item: `${siteUrl}/sectors` },
          { '@type': 'ListItem', position: 3, name: sector.name, item: pageUrl },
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
          <Link href="/sectors">Sectors</Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{sector.name}</span>
        </nav>

        <header className="ai-detail-header">
          <h1 className="ai-detail-h1">{sector.name}</h1>
          <p className="ai-detail-lead">{sector.description}</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/" className="ai-btn-secondary">
              ← Back to All 50 AI Tools
            </Link>
            <Link href="/alternatives" className="ai-btn-primary">
              Compare vs. Paid AI Tools
            </Link>
          </div>
        </header>

        <div className="ai-cards-grid" style={{ marginTop: 0 }}>
          {tools.map((tool) => (
            <article key={tool.slug} className="ai-card">
              <div>
                <div className="ai-card-header">
                  <div>
                    <h2 className="ai-card-title">
                      <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
                    </h2>
                    <span className="ai-card-meta">
                      {tool.maintainer} · {tool.primaryLanguage} · {tool.releaseYear}
                    </span>
                  </div>
                  <span className="ai-badge ai-badge-green">{tool.license}</span>
                </div>

                <p className="ai-card-tagline">{tool.tagline}</p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '12px',
                  }}
                >
                  <Cpu size={14} color="var(--accent-color)" />
                  <span>{tool.hardwareRequirements.vram}</span>
                </div>

                <ul className="ai-features-list">
                  {tool.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={15} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ai-card-footer">
                <Link href={`/tools/${tool.slug}`} className="ai-btn-primary">
                  <span>Read Full Technical Guide</span>
                  <ChevronRight size={15} />
                </Link>
                <a
                  href={tool.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ai-btn-secondary"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <section className="ai-section-card">
          <h2>Explore Other Open-Source AI Sectors</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {otherSectors.map((sec) => (
              <Link key={sec.slug} href={`/sectors/${sec.slug}`} className="ai-btn-secondary">
                {sec.name}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <LandingSiteFooter />
    </div>
  );
}
