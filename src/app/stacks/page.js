import Link from 'next/link';
import LandingSiteNav from '@/components/LandingSiteNav';
import LandingSiteFooter from '@/components/LandingSiteFooter';
import { AI_CURATED_STACKS, getSiteUrl, SITE_NAME } from '@/lib/tools-catalog';

export const metadata = {
  title: 'Curated Open-Source AI Architecture Blueprints & Stacks',
  description:
    'Production-tested open-source AI blueprints combining Hugging Face models, Ollama/vLLM inference, Unsloth/TRL fine-tuning, LangGraph agents, Qdrant RAG, and local voice/video studios.',
  alternates: { canonical: '/stacks' },
  openGraph: {
    title: `Open-Source AI Blueprints · ${SITE_NAME}`,
    description:
      'Complete open-source AI architectures for private ChatGPT, Hugging Face fine-tuning, RAG agents, and local media studios.',
    url: `${getSiteUrl()}/stacks`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Open-Source AI Blueprints · ${SITE_NAME}`,
    description: '4 battle-tested open-source AI stacks with links to full technical guides.',
    images: ['/opengraph-image'],
  },
};

export default function StacksPage() {
  return (
    <div className="landing-page">
      <LandingSiteNav />

      <div className="ai-detail-page" style={{ maxWidth: '1160px' }}>
        <nav className="ai-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">50 Open-Source AI Tools</Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>AI Stacks</span>
        </nav>

        <header className="ai-detail-header">
          <h1 className="ai-detail-h1">Curated Open-Source AI Architecture Stacks</h1>
          <p className="ai-detail-lead">
            Combine compatible open-source projects into complete, production-ready AI systems
            without vendor lock-in.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/" className="ai-btn-primary">
              Browse All 50 AI Tools
            </Link>
            <Link href="/alternatives" className="ai-btn-secondary">
              Compare vs. Paid AI
            </Link>
          </div>
        </header>

        <div className="ai-two-col-grid" style={{ marginTop: 0 }}>
          {AI_CURATED_STACKS.map((stack) => (
            <article key={stack.id} className="ai-panel">
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
                  {stack.title}
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  {stack.tagline}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
                  {stack.tools.map((t) => (
                    <div
                      key={t.slug}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.84rem',
                      }}
                    >
                      <Link
                        href={`/tools/${t.slug}`}
                        style={{ fontWeight: 700, color: 'var(--accent-color)' }}
                      >
                        {t.name}
                      </Link>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        {t.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: 'var(--ai-blue-subtle)',
                  color: 'var(--ai-blue-text)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                Recommended for: {stack.audience}
              </div>
            </article>
          ))}
        </div>
      </div>

      <LandingSiteFooter />
    </div>
  );
}
