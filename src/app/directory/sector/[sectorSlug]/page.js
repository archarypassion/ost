import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import {
  getPopulatedSectors,
  getSectorBySlug,
  getToolsBySector,
} from '@/lib/database';
import { SITE_NAME, getSiteUrl } from '@/lib/tools-catalog';

export function generateStaticParams() {
  return getPopulatedSectors().map((sector) => ({
    sectorSlug: sector.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { sectorSlug } = await params;
  const sector = getSectorBySlug(sectorSlug);
  const tools = getToolsBySector(sectorSlug);

  if (!sector || sector.slug === 'all' || tools.length === 0) {
    return { title: 'Sector Not Found' };
  }

  const path = `/directory/sector/${sector.slug}`;
  const siteUrl = getSiteUrl();
  const title = `Best Open-Source ${sector.name} Tools (${tools.length} Self-Hosted Projects)`;
  const description = `${sector.description} Compare ${tools.length} top open-source ${sector.name} tools with GitHub stars, licenses, and Docker deployment commands.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      url: `${siteUrl}${path}`,
      type: 'website',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${title} · ${SITE_NAME}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${SITE_NAME}`,
      description,
      images: ['/opengraph-image'],
    },
  };
}

export default async function DirectorySectorPage({ params }) {
  const { sectorSlug } = await params;
  const sector = getSectorBySlug(sectorSlug);
  const tools = getToolsBySector(sectorSlug).sort(
    (a, b) => (b.githubStarsNumeric || 0) - (a.githubStarsNumeric || 0),
  );

  if (!sector || sector.slug === 'all' || tools.length === 0) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/directory/sector/${sector.slug}`;
  const otherSectors = getPopulatedSectors().filter((s) => s.slug !== sector.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `Open-Source ${sector.name} Tools`,
        description: sector.description,
        url: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Directory', item: `${siteUrl}/directory` },
          { '@type': 'ListItem', position: 3, name: sector.name, item: pageUrl },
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

      <div className="g-tool-page" style={{ maxWidth: '1120px' }}>
        <nav className="g-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/directory">Directory</Link>
          <span>/</span>
          <span style={{ color: 'var(--g-text-primary)', fontWeight: 600 }}>{sector.name}</span>
        </nav>

        <header className="g-detail-header">
          <h1 className="g-detail-h1">Open-Source {sector.name}</h1>
          <p className="g-detail-lead">{sector.description}</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/directory" className="g-card-btn-secondary">
              ← All Directory Tools
            </Link>
            <Link href="/directory/alternatives" className="g-card-btn-primary">
              Compare Proprietary SaaS Savings
            </Link>
          </div>
        </header>

        <div className="g-tools-grid">
          {tools.map((tool) => (
            <article key={tool.slug} className="g-tool-card">
              <div>
                <div className="g-tool-header">
                  <div>
                    <h2 className="g-tool-name">
                      <Link href={`/directory/${tool.slug}`}>{tool.name}</Link>
                    </h2>
                    <span className="g-tool-category">
                      {tool.language} · Released {tool.releaseYear}
                    </span>
                  </div>
                  <div className="g-tool-stats">
                    <span className="g-stat-badge g-stat-stars">
                      <Star size={13} fill="currentColor" />
                      <span>{tool.githubStars}</span>
                    </span>
                    <span className="g-stat-badge g-stat-license">{tool.license}</span>
                  </div>
                </div>

                <p className="g-tool-tagline">{tool.tagline}</p>

                <div className="g-replaces-banner">
                  <span className="g-replaces-label">Replaces:</span>
                  <span className="g-replaces-val">{tool.replaces}</span>
                </div>

                <ul className="g-tool-features">
                  {tool.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="g-tool-feature-item">
                      <CheckCircle2 size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="g-tool-actions">
                <Link href={`/directory/${tool.slug}`} className="g-card-btn-primary">
                  <span>Specs &amp; Docker Guide</span>
                  <ChevronRight size={15} />
                </Link>
                <a
                  href={tool.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="g-card-btn-secondary"
                  title={`Visit ${tool.name}`}
                >
                  <span>Website</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <section className="g-content-card" style={{ marginTop: '36px' }}>
          <h2>Explore Other Open-Source Tech Sectors</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
            {otherSectors.map((sec) => (
              <Link
                key={sec.slug}
                href={`/directory/sector/${sec.slug}`}
                className="g-card-btn-secondary"
              >
                {sec.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
