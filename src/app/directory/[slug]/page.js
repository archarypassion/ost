import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, CheckCircle2, Star, Shield, Terminal, Layers } from 'lucide-react';
import {
  getAllTools,
  getToolBySlug,
  ALTERNATIVES_MATRIX,
  CURATED_STACKS,
} from '@/lib/database';
import { SITE_NAME, getSiteUrl } from '@/lib/tools-catalog';
import DirectoryCopyCode from '@/components/DirectoryCopyCode';

export function generateStaticParams() {
  return getAllTools().map((tool) => ({
    slug: tool.slug,
  }));
}

function getLicenseSummary(tool) {
  if (tool.licenseType === 'Permissive') {
    return `${tool.license} is a permissive open-source license, allowing commercial use, modification, private hosting, and distribution with minimal restrictions (typically retaining the original copyright notice).`;
  }
  return `${tool.license} is a copyleft open-source license, protecting software freedom by requiring derivative works or modified network services (for AGPL) to remain open source under compatible terms.`;
}

function buildToolFaqs(tool, migrationMatch) {
  const faqs = [
    {
      q: `Is ${tool.name} completely free and open source?`,
      a: `Yes. ${tool.name} is released under the ${tool.license} (${tool.licenseType}) open-source license. You can inspect its source code on GitHub and self-host it on your own servers without per-seat SaaS fees.`,
    },
    {
      q: `What proprietary software does ${tool.name} replace?`,
      a: migrationMatch
        ? `${tool.name} is a popular open-source alternative to ${tool.replaces} (${migrationMatch.pricing}). Teams typically switch for ${migrationMatch.whySwitch.toLowerCase()} — estimated savings: ${migrationMatch.savingsEstimate}.`
        : `${tool.name} serves as an open-source replacement for ${tool.replaces}, helping teams eliminate vendor lock-in and maintain full data ownership.`,
    },
    {
      q: `How can I deploy or self-host ${tool.name}?`,
      a: `Supported deployment options include ${tool.deployment.join(', ')}. Using Docker, you can launch an instance immediately via: ${tool.dockerCommand.split('\n')[0]}`,
    },
    {
      q: `What tech stack and language powers ${tool.name}?`,
      a: `${tool.name} is primarily written in ${tool.language} and uses ${tool.techStack.join(', ')}. Setup difficulty is rated "${tool.difficulty}".`,
    },
  ];
  return faqs;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: 'Project Not Found — Open Source Directory',
    };
  }

  const siteUrl = getSiteUrl();
  const path = `/directory/${tool.slug}`;
  const canonicalUrl = `${siteUrl}${path}`;
  const title = `${tool.name}: Open-Source Alternative to ${tool.replaces}`;
  const description = `${tool.name} (${tool.license}, ${tool.githubStars} ★) is a free open-source alternative to ${tool.replaces}. Docker quickstart, features, stack specs, and comparison guide.`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      type: 'article',
      siteName: SITE_NAME,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${title} · ${SITE_NAME}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${SITE_NAME}`,
      description: tool.tagline,
      images: ['/opengraph-image'],
    },
  };
}

export default async function DirectoryToolPage({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const allTools = getAllTools();
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/directory/${tool.slug}`;
  const dockerCmd = tool.dockerCommand || `docker run -d ${tool.slug}`;

  const migrationMatch = ALTERNATIVES_MATRIX.find(
    (item) => item.heroSlug === tool.slug,
  );
  const matchingStacks = CURATED_STACKS.filter((stack) =>
    stack.tools.some((st) => st.slug === tool.slug),
  );
  const sameSectorTools = allTools
    .filter((t) => t.sectorSlug === tool.sectorSlug && t.slug !== tool.slug)
    .slice(0, 4);

  const faqs = buildToolFaqs(tool, migrationMatch);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: tool.sector,
        operatingSystem: tool.deployment.join(', '),
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: tool.fullDescription || tool.shortDescription,
        license: tool.license,
        url: pageUrl,
        sameAs: [tool.website, tool.githubRepo].filter(Boolean),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Directory', item: `${siteUrl}/directory` },
          {
            '@type': 'ListItem',
            position: 3,
            name: tool.sector,
            item: `${siteUrl}/directory/sector/${tool.sectorSlug}`,
          },
          { '@type': 'ListItem', position: 4, name: tool.name, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="g-tool-page">
        {/* Breadcrumbs */}
        <nav className="g-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/directory">Directory</Link>
          <span>/</span>
          <Link href={`/directory/sector/${tool.sectorSlug}`}>{tool.sector}</Link>
          <span>/</span>
          <span style={{ color: 'var(--g-text-primary)', fontWeight: 600 }}>{tool.name}</span>
        </nav>

        {/* Header Card */}
        <div className="g-detail-header">
          <div>
            <h1 className="g-detail-h1">{tool.name}</h1>
            <span style={{ fontSize: '0.9rem', color: 'var(--g-text-secondary)', fontWeight: 500 }}>
              {tool.sector} {tool.releaseYear ? `· Released ${tool.releaseYear}` : ''} ·{' '}
              {tool.language}
            </span>
          </div>

          <p className="g-detail-lead">{tool.tagline}</p>

          <div className="g-detail-badges">
            <span
              className="g-stat-badge g-stat-stars"
              style={{ fontSize: '0.84rem', padding: '6px 12px' }}
            >
              <Star size={15} fill="currentColor" />
              <span>{tool.githubStars} GitHub Stars</span>
            </span>

            <span
              className="g-stat-badge g-stat-license"
              style={{ fontSize: '0.84rem', padding: '6px 12px' }}
            >
              License: {tool.license} ({tool.licenseType})
            </span>

            {tool.replaces && (
              <span className="g-replaces-banner" style={{ margin: 0 }}>
                <span className="g-replaces-label">Replaces:</span>
                <span className="g-replaces-val">{tool.replaces}</span>
              </span>
            )}
          </div>

          <div className="g-detail-actions">
            {tool.website && (
              <a
                href={tool.website}
                target="_blank"
                rel="noopener noreferrer"
                className="g-card-btn-primary"
                style={{ padding: '10px 20px', fontSize: '0.875rem' }}
              >
                <span>Visit Official Website</span>
                <ArrowUpRight size={16} />
              </a>
            )}

            {tool.githubRepo && (
              <a
                href={tool.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="g-card-btn-secondary"
                style={{ padding: '10px 18px', fontSize: '0.875rem' }}
              >
                <span>GitHub Repository ({tool.githubForks} forks)</span>
                <ArrowUpRight size={16} />
              </a>
            )}

            {tool.docsUrl && (
              <a
                href={tool.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="g-card-btn-secondary"
                style={{ padding: '10px 18px', fontSize: '0.875rem' }}
              >
                <span>Documentation</span>
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Overview & Proprietary Replacement Analysis */}
        <section className="g-content-card">
          <h2>
            What is {tool.name}? (Open-Source Alternative to {tool.replaces})
          </h2>
          <p>{tool.fullDescription}</p>
          <p>{tool.shortDescription}</p>

          <div
            style={{
              background: 'var(--g-surface-variant)',
              padding: '18px 20px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--g-border)',
              marginTop: '16px',
            }}
          >
            <h3
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: 'var(--g-text-primary)',
                margin: '0 0 8px',
              }}
            >
              Why Teams Switch From {tool.replaces}
            </h3>
            {migrationMatch ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem', color: 'var(--g-text-secondary)' }}>
                <div>
                  <strong>Proprietary Cost:</strong>{' '}
                  <span style={{ color: 'var(--g-red-text)', fontWeight: 600 }}>
                    {migrationMatch.pricing}
                  </span>
                </div>
                <div>
                  <strong>Key Advantage:</strong> {migrationMatch.whySwitch}
                </div>
                <div>
                  <strong>Estimated Savings:</strong>{' '}
                  <span style={{ color: 'var(--g-green-text)', fontWeight: 700 }}>
                    {migrationMatch.savingsEstimate}
                  </span>
                </div>
              </div>
            ) : (
              <p style={{ margin: 0 }}>
                Replacing <strong>{tool.replaces}</strong> with <strong>{tool.name}</strong> eliminates
                recurring proprietary licensing fees, prevents vendor lock-in, and gives engineering
                teams full control over deployment, privacy, and infrastructure scaling.
              </p>
            )}
          </div>
        </section>

        {/* Docker & CLI Quickstart */}
        <section className="g-content-card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={20} color="var(--g-blue)" />
            <span>Self-Hosting Quickstart &amp; Docker Deployment</span>
          </h2>
          <p>
            Run {tool.name} directly on your own VPS, homelab, or container cluster. Supported targets:{' '}
            <strong>{tool.deployment.join(', ')}</strong>.
          </p>

          <DirectoryCopyCode code={dockerCmd} label={`Copy ${tool.name} Docker command`} />

          {tool.cliInstall && (
            <>
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  marginTop: '18px',
                  marginBottom: '8px',
                  color: 'var(--g-text-primary)',
                }}
              >
                CLI / Native Package Installation
              </h3>
              <DirectoryCopyCode code={tool.cliInstall} label={`Copy ${tool.name} CLI command`} />
            </>
          )}
        </section>

        {/* Key Features */}
        {tool.features?.length > 0 && (
          <section className="g-content-card">
            <h2>Key Capabilities &amp; Architecture</h2>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginTop: '12px',
              }}
            >
              {tool.features.map((feature, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    fontSize: '0.95rem',
                    color: 'var(--g-text-secondary)',
                    lineHeight: '1.55',
                  }}
                >
                  <CheckCircle2
                    size={20}
                    color="var(--g-green)"
                    style={{ flexShrink: 0, marginTop: '2px' }}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Technical Specs & Licensing */}
        <section className="g-content-card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={20} color="var(--g-blue)" />
            <span>Technical Specifications &amp; License Breakdown</span>
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '14px',
              marginTop: '14px',
              marginBottom: '16px',
            }}
          >
            <div
              style={{
                background: 'var(--g-surface-variant)',
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--g-border)',
              }}
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  color: 'var(--g-text-muted)',
                }}
              >
                Primary Language
              </span>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '4px' }}>
                {tool.language}
              </div>
            </div>

            <div
              style={{
                background: 'var(--g-surface-variant)',
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--g-border)',
              }}
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  color: 'var(--g-text-muted)',
                }}
              >
                License Model
              </span>
              <div
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  marginTop: '4px',
                  color: 'var(--g-green-text)',
                }}
              >
                {tool.license} ({tool.licenseType})
              </div>
            </div>

            <div
              style={{
                background: 'var(--g-surface-variant)',
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--g-border)',
              }}
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  color: 'var(--g-text-muted)',
                }}
              >
                Initial Release
              </span>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '4px' }}>
                {tool.releaseYear}
              </div>
            </div>

            <div
              style={{
                background: 'var(--g-surface-variant)',
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--g-border)',
              }}
            >
              <span
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  color: 'var(--g-text-muted)',
                }}
              >
                Setup Difficulty
              </span>
              <div
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  marginTop: '4px',
                  color: 'var(--g-blue-text)',
                }}
              >
                {tool.difficulty}
              </div>
            </div>
          </div>

          <p>{getLicenseSummary(tool)}</p>

          {tool.techStack?.length > 0 && (
            <div
              style={{
                padding: '12px 16px',
                background: 'var(--g-blue-subtle)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(26, 115, 232, 0.2)',
              }}
            >
              <span style={{ fontSize: '0.84rem', color: 'var(--g-blue-text)', fontWeight: 600 }}>
                Core Stack Components: {tool.techStack.join(' · ')}
              </span>
            </div>
          )}
        </section>

        {/* Curated Stacks featuring this tool */}
        {matchingStacks.length > 0 && (
          <section className="g-content-card">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={20} color="var(--g-blue)" />
              <span>Recommended Stacks Using {tool.name}</span>
            </h2>
            {matchingStacks.map((stack) => (
              <div key={stack.id} style={{ marginTop: '12px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>
                  {stack.title}
                </h3>
                <p style={{ marginBottom: '12px' }}>{stack.tagline}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {stack.tools.map((st) => (
                    <Link
                      key={st.slug}
                      href={`/directory/${st.slug}`}
                      className="g-card-btn-secondary"
                    >
                      <span>{st.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* FAQs */}
        <section className="g-content-card">
          <h2>Frequently Asked Questions About {tool.name}</h2>
          <div className="ost-faq-list">
            {faqs.map((faq) => (
              <div key={faq.q} className="ost-faq-item">
                <h3 className="ost-faq-q">{faq.q}</h3>
                <p className="ost-faq-a">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Tools in Sector */}
        {sameSectorTools.length > 0 && (
          <section style={{ marginTop: '36px' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '14px' }}>
              More Open-Source Tools in {tool.sector}
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '16px',
              }}
            >
              {sameSectorTools.map((other) => (
                <Link
                  key={other.slug}
                  href={`/directory/${other.slug}`}
                  className="g-tool-card"
                  style={{ padding: '16px' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                    }}
                  >
                    <span style={{ fontWeight: 700, color: 'var(--g-text-primary)' }}>
                      {other.name}
                    </span>
                    <span className="g-stat-badge g-stat-stars">★ {other.githubStars}</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--g-text-secondary)', margin: 0 }}>
                    {other.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Cross-link to Online Diagnostics */}
        <section className="g-content-card" style={{ marginTop: '28px' }}>
          <h2>Free Web &amp; Deployment Diagnostic Utilities</h2>
          <p>
            Self-hosting {tool.name} on your own domain? Validate your production server setup with
            our instant online diagnostic tools:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <Link href="/tools/ssl-checker" className="g-card-btn-secondary">
              SSL Certificate Checker
            </Link>
            <Link href="/tools/security-headers" className="g-card-btn-secondary">
              Security Headers Checker
            </Link>
            <Link href="/tools/dns-propagation" className="g-card-btn-secondary">
              DNS Propagation Checker
            </Link>
            <Link href="/tools/http-status" className="g-card-btn-secondary">
              HTTP Status Checker
            </Link>
            <Link href="/tools/on-page-seo" className="g-card-btn-secondary">
              On-Page SEO Checker
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
