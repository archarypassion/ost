import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Shield,
  Sparkles,
  Terminal,
  AlertTriangle,
} from 'lucide-react';
import LandingSiteNav from '@/components/LandingSiteNav';
import LandingSiteFooter from '@/components/LandingSiteFooter';
import CopyCodeBlock from '@/components/CopyCodeBlock';
import {
  getAllAiTools,
  getAiToolBySlug,
  AI_ALTERNATIVES_MATRIX,
  AI_CURATED_STACKS,
} from '@/lib/tools-catalog';
import { buildAiToolMetadata, buildAiToolJsonLd } from '@/lib/tool-metadata';

export function generateStaticParams() {
  return getAllAiTools().map((tool) => ({
    toolSlug: tool.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { toolSlug } = await params;
  return buildAiToolMetadata(toolSlug);
}

export default async function AiToolDetailPage({ params }) {
  const { toolSlug } = await params;
  const tool = getAiToolBySlug(toolSlug);

  if (!tool) {
    notFound();
  }

  const allTools = getAllAiTools();
  const jsonLd = buildAiToolJsonLd(tool);
  const matchingAlternatives = AI_ALTERNATIVES_MATRIX.filter(
    (item) => item.heroSlug === tool.slug,
  );
  const matchingStacks = AI_CURATED_STACKS.filter((stack) =>
    stack.tools.some((st) => st.slug === tool.slug),
  );
  const relatedTools = allTools
    .filter((t) => t.sectorSlug === tool.sectorSlug && t.slug !== tool.slug)
    .slice(0, 4);

  return (
    <div className="landing-page">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <LandingSiteNav />

      <article className="ai-detail-page">
        {/* Breadcrumbs */}
        <nav className="ai-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">50 Open-Source AI Tools</Link>
          <span>/</span>
          <Link href={`/sectors/${tool.sectorSlug}`}>{tool.sector}</Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{tool.name}</span>
        </nav>

        {/* Header Card */}
        <header className="ai-detail-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h1 className="ai-detail-h1">{tool.name}</h1>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {tool.sector} · Maintainer: <strong>{tool.maintainer}</strong> · Released{' '}
                {tool.releaseYear}
              </div>
            </div>
            <div className="ai-badges">
              <span className="ai-badge ai-badge-green">
                {tool.license} ({tool.licenseType})
              </span>
              <span className="ai-badge ai-badge-blue">{tool.primaryLanguage}</span>
            </div>
          </div>

          <p className="ai-detail-lead">{tool.tagline}</p>

          <div className="ai-replaces-pill">
            <span className="ai-replaces-label">Replaces:</span>
            <span style={{ fontWeight: 600 }}>{tool.replaces}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '14px', borderTop: '1px solid var(--divider-color)' }}>
            {tool.website && (
              <a
                href={tool.website}
                target="_blank"
                rel="noopener noreferrer"
                className="ai-btn-primary"
                style={{ padding: '9px 18px' }}
              >
                <span>Official Site</span>
                <ArrowUpRight size={15} />
              </a>
            )}
            <a
              href={tool.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="ai-btn-secondary"
              style={{ padding: '9px 16px' }}
            >
              <span>GitHub Repository</span>
              <ArrowUpRight size={15} />
            </a>
            {tool.huggingfaceUrl && (
              <a
                href={tool.huggingfaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ai-btn-secondary"
                style={{ padding: '9px 16px' }}
              >
                <span>Hugging Face Hub / Docs</span>
                <ArrowUpRight size={15} />
              </a>
            )}
            {tool.docsUrl && (
              <a
                href={tool.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ai-btn-secondary"
                style={{ padding: '9px 16px' }}
              >
                <span>Documentation</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </header>

        {/* Overview & Architecture */}
        <section className="ai-section-card">
          <h2>
            <Sparkles size={20} color="var(--accent-color)" />
            <span>Overview &amp; Under-the-Hood Architecture</span>
          </h2>
          {tool.fullDescription.split('\n\n').map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
          <div
            style={{
              padding: '16px',
              borderRadius: '12px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              marginTop: '10px',
            }}
          >
            <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              Architecture Highlights:
            </strong>
            <p style={{ margin: '6px 0 0', fontSize: '0.9rem' }}>{tool.architectureHighlights}</p>
          </div>
        </section>

        {/* Hugging Face Integration */}
        <section className="ai-section-card">
          <h2>
            <Layers size={20} color="var(--ai-amber-text)" />
            <span>Hugging Face Hub &amp; Model Compatibility</span>
          </h2>
          <p>{tool.huggingfaceIntegration}</p>
          {tool.supportedFormats?.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
              {tool.supportedFormats.map((fmt) => (
                <span key={fmt} className="ai-badge ai-badge-purple">
                  {fmt}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Installation & Quickstart Code */}
        <section className="ai-section-card">
          <h2>
            <Terminal size={20} color="var(--accent-color)" />
            <span>Installation, Docker &amp; Quickstart Code</span>
          </h2>

          <h3>Primary Install</h3>
          <CopyCodeBlock code={tool.installCommand} label={`Copy ${tool.name} install command`} />

          {tool.dockerCommand && tool.dockerCommand !== tool.installCommand && (
            <>
              <h3>Docker / Container Setup</h3>
              <CopyCodeBlock
                code={tool.dockerCommand}
                label={`Copy ${tool.name} Docker command`}
              />
            </>
          )}

          <h3>Working Quickstart Snippet</h3>
          <CopyCodeBlock code={tool.codeExample} label={`Copy ${tool.name} code example`} />
        </section>

        {/* Hardware & Deployment Specs */}
        <section className="ai-section-card">
          <h2>
            <Cpu size={20} color="var(--accent-color)" />
            <span>Hardware Requirements &amp; Deployment Matrix</span>
          </h2>

          <div className="ai-spec-grid">
            <div className="ai-spec-box">
              <span className="ai-spec-label">VRAM / Accelerator</span>
              <span className="ai-spec-value">{tool.hardwareRequirements.vram}</span>
            </div>
            <div className="ai-spec-box">
              <span className="ai-spec-label">System RAM</span>
              <span className="ai-spec-value">{tool.hardwareRequirements.ram}</span>
            </div>
            <div className="ai-spec-box">
              <span className="ai-spec-label">Supported GPUs / Hardware</span>
              <span className="ai-spec-value">{tool.hardwareRequirements.gpuSupport}</span>
            </div>
            <div className="ai-spec-box">
              <span className="ai-spec-label">Setup Difficulty</span>
              <span className="ai-spec-value">{tool.hardwareRequirements.difficulty}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
            <span className="ai-badge">Deployment: {tool.deployment.join(' · ')}</span>
            <span className="ai-badge ai-badge-blue">Stack: {tool.techStack.join(' · ')}</span>
          </div>
        </section>

        {/* Key Capabilities & Production Use Cases */}
        <section className="ai-section-card">
          <h2>
            <CheckCircle2 size={20} color="var(--ai-green)" />
            <span>Key Capabilities &amp; Production Use Cases</span>
          </h2>

          <h3>Core Capabilities</h3>
          <ul className="ai-features-list" style={{ marginTop: '8px' }}>
            {tool.features.map((feat, idx) => (
              <li key={idx}>
                <CheckCircle2 size={16} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <h3>Where Teams Use {tool.name}</h3>
          <ul style={{ marginLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
            {tool.useCases.map((uc, idx) => (
              <li key={idx} style={{ marginBottom: '6px' }}>
                {uc}
              </li>
            ))}
          </ul>
        </section>

        {/* Pros & Honest Limitations */}
        <section className="ai-section-card">
          <h2>
            <Shield size={20} color="var(--accent-color)" />
            <span>Strengths &amp; Engineering Trade-Offs</span>
          </h2>
          <div className="ai-pros-cons">
            <div className="ai-pros-box">
              <h3 style={{ marginTop: 0, color: 'var(--ai-green-text)' }}>Why Choose {tool.name}</h3>
              <ul style={{ marginLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {tool.pros.map((pro, idx) => (
                  <li key={idx} style={{ marginBottom: '6px' }}>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            <div className="ai-cons-box">
              <h3 style={{ marginTop: 0, color: 'var(--ai-amber-text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={16} />
                <span>Limitations to Watch</span>
              </h3>
              <ul style={{ marginLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {tool.limitations.map((lim, idx) => (
                  <li key={idx} style={{ marginBottom: '6px' }}>
                    {lim}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Proprietary Comparison & Curated Stacks */}
        {(matchingAlternatives.length > 0 || matchingStacks.length > 0) && (
          <section className="ai-section-card">
            <h2>Ecosystem Context &amp; Stacks</h2>

            {matchingAlternatives.map((alt) => (
              <div
                key={alt.proprietary}
                style={{
                  padding: '14px 16px',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  marginBottom: '14px',
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: '4px' }}>
                  Replacing {alt.proprietary} with {alt.openSourceHero}
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>{alt.whySwitch}</p>
              </div>
            ))}

            {matchingStacks.map((stack) => (
              <div key={stack.id} style={{ marginTop: '12px' }}>
                <h3>Part of: {stack.title}</h3>
                <p>{stack.tagline}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {stack.tools.map((st) => (
                    <Link key={st.slug} href={`/tools/${st.slug}`} className="ai-btn-secondary">
                      {st.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* FAQs */}
        {tool.faqs?.length > 0 && (
          <section className="ai-section-card">
            <h2>Frequently Asked Questions About {tool.name}</h2>
            <div>
              {tool.faqs.map((faq) => (
                <div key={faq.q} className="ai-faq-item">
                  <h3 style={{ marginTop: 0 }}>{faq.q}</h3>
                  <p style={{ marginBottom: 0 }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section style={{ marginTop: '28px' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '14px' }}>
              More Open-Source Tools in {tool.sector}
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '14px',
              }}
            >
              {relatedTools.map((other) => (
                <Link key={other.slug} href={`/tools/${other.slug}`} className="ai-card" style={{ padding: '16px' }}>
                  <div style={{ fontWeight: 700, marginBottom: '6px' }}>{other.name}</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    {other.tagline}
                  </p>
                  <span className="ai-badge ai-badge-green" style={{ width: 'fit-content' }}>
                    {other.license}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <LandingSiteFooter />
    </div>
  );
}
