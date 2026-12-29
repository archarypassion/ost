import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import LandingSiteNav from '@/components/LandingSiteNav';
import LandingSiteFooter from '@/components/LandingSiteFooter';
import {
  getPopulatedAiSectors,
  getAiToolsBySector,
  getSiteUrl,
  SITE_NAME,
} from '@/lib/tools-catalog';

export const metadata = {
  title: '8 Open-Source AI Sectors & Categories',
  description:
    'Browse 50 open-source AI tools organized by sector: Local LLM Inference, Hugging Face Core, Fine-Tuning & QLoRA, Chat UIs, AI Agents & Coding, RAG & Vector DBs, Vision/Voice AI, and Observability.',
  alternates: { canonical: '/sectors' },
  openGraph: {
    title: `Open-Source AI Sectors · ${SITE_NAME}`,
    description:
      'Explore all 8 open-source AI technology categories and Hugging Face ecosystem tools.',
    url: `${getSiteUrl()}/sectors`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Open-Source AI Sectors · ${SITE_NAME}`,
    description: 'Explore all 8 open-source AI categories.',
    images: ['/opengraph-image'],
  },
};

export default function SectorsIndexPage() {
  const sectors = getPopulatedAiSectors();

  return (
    <div className="landing-page">
      <LandingSiteNav />

      <div className="ai-detail-page" style={{ maxWidth: '1160px' }}>
        <header className="ai-detail-header">
          <h1 className="ai-detail-h1">8 Open-Source AI Tool Sectors</h1>
          <p className="ai-detail-lead">
            Navigate all 50 curated open-source AI frameworks, Hugging Face libraries, agents, and
            self-hosted models by infrastructure layer.
          </p>
          <Link href="/" className="ai-btn-primary">
            Explore All 50 AI Tools
          </Link>
        </header>

        <div className="ai-two-col-grid">
          {sectors.map((sector) => {
            const tools = getAiToolsBySector(sector.slug);
            return (
              <article key={sector.slug} className="ai-panel">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h2 style={{ fontSize: '1.22rem', fontWeight: 700 }}>{sector.name}</h2>
                    <span className="ai-badge ai-badge-blue">{tools.length} tools</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                    {sector.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
                    {tools.map((t) => (
                      <Link key={t.slug} href={`/tools/${t.slug}`} className="ai-badge">
                        {t.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  href={`/sectors/${sector.slug}`}
                  className="ai-btn-primary"
                  style={{ width: 'fit-content' }}
                >
                  <span>Open {sector.shortName}</span>
                  <ChevronRight size={14} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>

      <LandingSiteFooter />
    </div>
  );
}
