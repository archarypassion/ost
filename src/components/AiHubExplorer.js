"use client";

import { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  Sparkles,
  Copy,
  Check,
  X,
  Terminal,
  ChevronRight,
  Info,
  ArrowUpRight,
  CheckCircle2,
  LayoutGrid,
  Table as TableIcon,
  ArrowRightLeft,
  Blocks,
  Download,
  Filter,
  ArrowUpDown,
  Cpu,
} from 'lucide-react';
import {
  AI_TOOLS,
  AI_SECTORS,
  AI_ALTERNATIVES_MATRIX,
  AI_CURATED_STACKS,
  getAiDirectoryStats,
  getPopulatedAiSectors,
  searchAiTools,
} from '@/lib/ai-tools';

function isHuggingFaceNative(tool) {
  return (
    tool.maintainer.toLowerCase().includes('hugging face') ||
    tool.sectorSlug === 'huggingface-ecosystem'
  );
}

export default function AiHubExplorer() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('all');
  const [selectedLicense, setSelectedLicense] = useState('all');
  const [huggingfaceOnly, setHuggingfaceOnly] = useState(false);
  const [selectedSort, setSelectedSort] = useState('featured');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table' | 'alternatives' | 'stacks'
  const [activeModalTool, setActiveModalTool] = useState(null);
  const [modalTab, setModalTab] = useState('overview');
  const [copiedSlug, setCopiedSlug] = useState(null);
  const searchInputRef = useRef(null);

  const stats = useMemo(() => getAiDirectoryStats(), []);
  const populatedSectors = useMemo(() => getPopulatedAiSectors(), []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setActiveModalTool(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredTools = useMemo(() => {
    return searchAiTools({
      query: searchQuery,
      sector: selectedSector,
      license: selectedLicense,
      huggingfaceOnly,
      sort: selectedSort,
    });
  }, [searchQuery, selectedSector, selectedLicense, huggingfaceOnly, selectedSort]);

  const sectorCounts = useMemo(() => {
    const counts = { all: AI_TOOLS.length };
    AI_TOOLS.forEach((t) => {
      counts[t.sectorSlug] = (counts[t.sectorSlug] || 0) + 1;
    });
    return counts;
  }, []);

  const copyCommand = (text, slug) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    }
  };

  const exportJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(AI_TOOLS, null, 2));
    const anchor = document.createElement('a');
    anchor.setAttribute('href', dataStr);
    anchor.setAttribute('download', 'open-source-ai-tools-50.json');
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <>
      {/* Hero Section */}
      <section className="ai-hero">
        <div className="ai-hero-badge">
          <Sparkles size={14} />
          <span>50 Verified Open-Source AI Tools · Hugging Face &amp; Self-Hosted Stack</span>
        </div>

        <h1 className="ai-hero-title">
          50 Best <span>Open-Source AI Tools</span> &amp; Hugging Face Projects
        </h1>

        <p className="ai-hero-subtitle">
          In-depth technical guides, hardware VRAM specs, Hugging Face Hub compatibility, install
          snippets, and honest trade-offs across local LLMs, fine-tuning, AI agents, RAG, image/video
          diffusion, and voice AI.
        </p>

        {/* Search Input */}
        <div className="ai-search-wrap">
          <div className="ai-search-bar">
            <Search size={20} className="ai-search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              className="ai-search-input"
              placeholder="Search 50 AI tools, Hugging Face, GGUF, VRAM, RAG, LoRA, Midjourney..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search 50 open-source AI tools"
            />
            {searchQuery ? (
              <button
                type="button"
                className="ai-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            ) : (
              <div className="ai-search-kbd">Ctrl K</div>
            )}
          </div>
        </div>

        {/* Metrics */}
        <div className="ai-metrics-grid">
          <div className="ai-metric-card">
            <div className="ai-metric-val">{stats.totalTools}</div>
            <div className="ai-metric-label">Detailed AI Tools</div>
          </div>
          <div className="ai-metric-card">
            <div className="ai-metric-val">{stats.totalSectors}</div>
            <div className="ai-metric-label">AI Tech Sectors</div>
          </div>
          <div className="ai-metric-card">
            <div className="ai-metric-val" style={{ color: 'var(--ai-amber-text)' }}>
              {stats.huggingFaceCount}
            </div>
            <div className="ai-metric-label">Hugging Face Integrated</div>
          </div>
          <div className="ai-metric-card">
            <div className="ai-metric-val" style={{ color: 'var(--ai-green)' }}>
              {stats.permissiveCount}
            </div>
            <div className="ai-metric-label">MIT / Apache / BSD Tools</div>
          </div>
        </div>
      </section>

      {/* Main Directory Explorer */}
      <div className="ai-container" id="explorer">
        <div className="ai-controls-bar">
          <div className="ai-view-switcher" role="tablist" aria-label="Explorer View">
            <button
              type="button"
              className={`ai-view-btn ${viewMode === 'cards' ? 'active' : ''}`}
              onClick={() => setViewMode('cards')}
            >
              <LayoutGrid size={15} />
              <span>Detailed Cards</span>
            </button>
            <button
              type="button"
              className={`ai-view-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
            >
              <TableIcon size={15} />
              <span>Spec Matrix</span>
            </button>
            <button
              type="button"
              className={`ai-view-btn ${viewMode === 'alternatives' ? 'active' : ''}`}
              onClick={() => setViewMode('alternatives')}
            >
              <ArrowRightLeft size={15} />
              <span>vs. Paid AI</span>
            </button>
            <button
              type="button"
              className={`ai-view-btn ${viewMode === 'stacks' ? 'active' : ''}`}
              onClick={() => setViewMode('stacks')}
            >
              <Blocks size={15} />
              <span>AI Blueprints</span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <Link href="/sectors" className="ai-btn-secondary">
              <span>All {stats.totalSectors} Sectors</span>
            </Link>
            <button type="button" className="ai-btn-secondary" onClick={exportJson}>
              <Download size={14} />
              <span>Export JSON</span>
            </button>
          </div>
        </div>

        {/* Sector & Granular Filters */}
        {(viewMode === 'cards' || viewMode === 'table') && (
          <div>
            <div className="ai-chips-row" role="tablist" aria-label="AI Sector Filter">
              {AI_SECTORS.map((sec) => (
                <button
                  key={sec.slug}
                  type="button"
                  role="tab"
                  aria-selected={selectedSector === sec.slug}
                  className={`ai-chip ${selectedSector === sec.slug ? 'active' : ''}`}
                  onClick={() => setSelectedSector(sec.slug)}
                >
                  <span>{sec.shortName || sec.name}</span>
                  <span style={{ opacity: 0.7, fontSize: '0.72rem' }}>
                    ({sectorCounts[sec.slug] || 0})
                  </span>
                </button>
              ))}
            </div>

            <div className="ai-filter-bar">
              <div className="ai-filter-controls">
                <button
                  type="button"
                  className={`ai-hf-toggle ${huggingfaceOnly ? 'active' : ''}`}
                  onClick={() => setHuggingfaceOnly((v) => !v)}
                >
                  <span>Hugging Face Core Only</span>
                </button>

                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.8125rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Filter size={14} />
                  <span>License:</span>
                  <select
                    className="ai-select"
                    value={selectedLicense}
                    onChange={(e) => setSelectedLicense(e.target.value)}
                  >
                    <option value="all">All Licenses</option>
                    <option value="permissive">Permissive (Apache / MIT / PostgreSQL)</option>
                    <option value="copyleft">Copyleft (GPL / AGPL)</option>
                    <option value="source-available">Source-Available (Dify / Open WebUI)</option>
                    <option value="apache-2.0">Apache-2.0</option>
                    <option value="mit">MIT</option>
                  </select>
                </label>

                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.8125rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <ArrowUpDown size={14} />
                  <span>Sort:</span>
                  <select
                    className="ai-select"
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                  >
                    <option value="featured">Curated Stack Order</option>
                    <option value="name">Alphabetical (A–Z)</option>
                    <option value="year">Newest Release Year</option>
                  </select>
                </label>

                {selectedSector !== 'all' && (
                  <Link
                    href={`/sectors/${selectedSector}`}
                    style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--accent-color)' }}
                  >
                    Open full sector page →
                  </Link>
                )}
              </div>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Showing <strong>{filteredTools.length}</strong> of {AI_TOOLS.length} open-source AI
                tools
              </div>
            </div>
          </div>
        )}

        {/* VIEW 1: Detailed Cards */}
        {viewMode === 'cards' && (
          <main>
            {filteredTools.length === 0 ? (
              <div className="ai-section-card" style={{ textAlign: 'center', margin: '28px 0 56px', padding: '48px 20px' }}>
                <Info size={36} color="var(--text-muted)" style={{ marginBottom: '10px' }} />
                <h2 style={{ justifyContent: 'center' }}>No AI tools matched your filter</h2>
                <p>Clear your search query or reset filters to view all 50 open-source AI tools.</p>
                <button
                  type="button"
                  className="ai-btn-primary"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedSector('all');
                    setSelectedLicense('all');
                    setHuggingfaceOnly(false);
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="ai-cards-grid">
                {filteredTools.map((tool) => (
                  <article key={tool.slug} className="ai-card">
                    <div>
                      <div className="ai-card-header">
                        <div>
                          <h2 className="ai-card-title">
                            <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
                          </h2>
                          <Link href={`/sectors/${tool.sectorSlug}`} className="ai-card-meta">
                            {tool.sector} · {tool.maintainer}
                          </Link>
                        </div>

                        <div className="ai-badges">
                          {isHuggingFaceNative(tool) && (
                            <span className="ai-badge ai-badge-hf">Hugging Face</span>
                          )}
                          <span className="ai-badge ai-badge-green">{tool.license}</span>
                        </div>
                      </div>

                      <p className="ai-card-tagline">{tool.tagline}</p>

                      <div className="ai-replaces-pill">
                        <span className="ai-replaces-label">Replaces:</span>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                          {tool.replaces}
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)',
                          marginBottom: '12px',
                        }}
                      >
                        <Cpu size={14} color="var(--accent-color)" />
                        <span>
                          <strong>VRAM / Compute:</strong> {tool.hardwareRequirements.vram}
                        </span>
                      </div>

                      <ul className="ai-features-list">
                        {tool.features.slice(0, 3).map((feat, idx) => (
                          <li key={idx}>
                            <CheckCircle2 size={15} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="ai-snippet-row">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                          <Terminal size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                          <code className="ai-snippet-code">{tool.installCommand}</code>
                        </div>
                        <button
                          type="button"
                          className={`ai-copy-btn ${copiedSlug === tool.slug ? 'copied' : ''}`}
                          onClick={() => copyCommand(tool.installCommand, tool.slug)}
                        >
                          {copiedSlug === tool.slug ? <Check size={12} /> : <Copy size={12} />}
                          <span>{copiedSlug === tool.slug ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="ai-card-footer">
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <Link href={`/tools/${tool.slug}`} className="ai-btn-primary">
                          <span>Full Technical Guide</span>
                          <ChevronRight size={15} />
                        </Link>
                        <button
                          type="button"
                          className="ai-btn-secondary"
                          onClick={() => {
                            setActiveModalTool(tool);
                            setModalTab('overview');
                          }}
                        >
                          <span>Quick View</span>
                        </button>
                      </div>

                      <div style={{ display: 'flex', gap: '6px' }}>
                        {tool.huggingfaceUrl && (
                          <a
                            href={tool.huggingfaceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ai-btn-secondary"
                            style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                            title="Hugging Face Hub / Docs"
                          >
                            <span>HF</span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}
                        <a
                          href={tool.githubRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ai-btn-secondary"
                          style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                          title="GitHub Repository"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </main>
        )}

        {/* VIEW 2: Spec Matrix Table */}
        {viewMode === 'table' && (
          <section className="ai-table-wrap">
            <table className="ai-table">
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>Sector</th>
                  <th>License</th>
                  <th>Language</th>
                  <th>Formats / Protocols</th>
                  <th>Install Command</th>
                  <th>Guide</th>
                </tr>
              </thead>
              <tbody>
                {filteredTools.map((tool) => (
                  <tr key={tool.slug}>
                    <td>
                      <Link
                        href={`/tools/${tool.slug}`}
                        style={{ fontWeight: 700, color: 'var(--accent-color)' }}
                      >
                        {tool.name}
                      </Link>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{tool.sector}</td>
                    <td>
                      <span className="ai-badge ai-badge-green">{tool.license}</span>
                    </td>
                    <td>{tool.primaryLanguage}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>
                      {tool.supportedFormats.slice(0, 2).join(', ')}
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`ai-copy-btn ${copiedSlug === tool.slug ? 'copied' : ''}`}
                        onClick={() => copyCommand(tool.installCommand, tool.slug)}
                        title={tool.installCommand}
                      >
                        {copiedSlug === tool.slug ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copiedSlug === tool.slug ? 'Copied' : 'Copy Install'}</span>
                      </button>
                    </td>
                    <td>
                      <Link href={`/tools/${tool.slug}`} className="ai-btn-secondary" style={{ padding: '4px 10px' }}>
                        Specs
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* VIEW 3: Proprietary AI Alternatives */}
        {viewMode === 'alternatives' && (
          <section className="ai-two-col-grid">
            {AI_ALTERNATIVES_MATRIX.map((item) => (
              <div key={item.proprietary} className="ai-panel">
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
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    {item.whySwitch}
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                    <strong>Trade-off:</strong> {item.tradeOff}
                  </p>
                </div>

                <Link href={`/tools/${item.heroSlug}`} className="ai-btn-primary" style={{ width: 'fit-content' }}>
                  <span>Explore {item.openSourceHero}</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </section>
        )}

        {/* VIEW 4: Curated AI Blueprints */}
        {viewMode === 'stacks' && (
          <section className="ai-two-col-grid">
            {AI_CURATED_STACKS.map((stack) => (
              <div key={stack.id} className="ai-panel">
                <div>
                  <h2 style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: '6px' }}>
                    {stack.title}
                  </h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                    {stack.tagline}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                    {stack.tools.map((t) => (
                      <div
                        key={t.slug}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '8px 12px',
                          borderRadius: '8px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-color)',
                          fontSize: '0.82rem',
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
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}
                >
                  Built for: {stack.audience}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Crawlable Sector Index */}
        <section className="ai-section-card" style={{ marginBottom: '56px' }}>
          <h2>Browse All {populatedSectors.length} Open-Source AI Sectors</h2>
          <p>
            Every sector below links to its dedicated category page with hardware requirements,
            Hugging Face integrations, and installation commands:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {populatedSectors.map((sec) => (
              <Link key={sec.slug} href={`/sectors/${sec.slug}`} className="ai-btn-secondary">
                <span>{sec.name}</span>
                <span style={{ opacity: 0.7 }}>({sectorCounts[sec.slug] || 0})</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Quick View Modal */}
      {activeModalTool && (
        <div className="ai-modal-backdrop" onClick={() => setActiveModalTool(null)}>
          <div className="ai-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ai-modal-head">
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 700, margin: 0 }}>
                  {activeModalTool.name}
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                  <span className="ai-badge ai-badge-blue">{activeModalTool.sector}</span>
                  <span className="ai-badge ai-badge-green">{activeModalTool.license}</span>
                  <span className="ai-badge">{activeModalTool.primaryLanguage}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalTool(null)}
                style={{ border: 'none', background: 'transparent', color: 'var(--text-secondary)', padding: '6px' }}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ai-modal-body">
              <div className="ai-modal-tabs">
                <button
                  type="button"
                  className={`ai-modal-tab ${modalTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setModalTab('overview')}
                >
                  Overview &amp; Hugging Face
                </button>
                <button
                  type="button"
                  className={`ai-modal-tab ${modalTab === 'install' ? 'active' : ''}`}
                  onClick={() => setModalTab('install')}
                >
                  Install &amp; Code
                </button>
                <button
                  type="button"
                  className={`ai-modal-tab ${modalTab === 'hardware' ? 'active' : ''}`}
                  onClick={() => setModalTab('hardware')}
                >
                  Hardware &amp; Formats
                </button>
              </div>

              {modalTab === 'overview' && (
                <div>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                    {activeModalTool.fullDescription}
                  </p>
                  <div
                    style={{
                      padding: '14px',
                      borderRadius: '10px',
                      background: 'var(--ai-amber-subtle)',
                      color: 'var(--ai-amber-text)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <strong>Hugging Face Integration:</strong> {activeModalTool.huggingfaceIntegration}
                  </div>
                </div>
              )}

              {modalTab === 'install' && (
                <div>
                  <p style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                    Install Command
                  </p>
                  <div className="ai-code-block">
                    <pre>
                      <code>{activeModalTool.installCommand}</code>
                    </pre>
                  </div>
                  <p style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>
                    Quickstart Code
                  </p>
                  <div className="ai-code-block">
                    <pre>
                      <code>{activeModalTool.codeExample}</code>
                    </pre>
                  </div>
                </div>
              )}

              {modalTab === 'hardware' && (
                <div className="ai-spec-grid" style={{ marginTop: 0 }}>
                  <div className="ai-spec-box">
                    <span className="ai-spec-label">VRAM</span>
                    <span className="ai-spec-value">{activeModalTool.hardwareRequirements.vram}</span>
                  </div>
                  <div className="ai-spec-box">
                    <span className="ai-spec-label">System RAM</span>
                    <span className="ai-spec-value">{activeModalTool.hardwareRequirements.ram}</span>
                  </div>
                  <div className="ai-spec-box">
                    <span className="ai-spec-label">GPU Support</span>
                    <span className="ai-spec-value">
                      {activeModalTool.hardwareRequirements.gpuSupport}
                    </span>
                  </div>
                  <div className="ai-spec-box">
                    <span className="ai-spec-label">Formats</span>
                    <span className="ai-spec-value">
                      {activeModalTool.supportedFormats.join(', ')}
                    </span>
                  </div>
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                  marginTop: '20px',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--divider-color)',
                }}
              >
                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href={activeModalTool.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ai-btn-secondary"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                  {activeModalTool.huggingfaceUrl && (
                    <a
                      href={activeModalTool.huggingfaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ai-btn-secondary"
                    >
                      <span>Hugging Face</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>

                <Link
                  href={`/tools/${activeModalTool.slug}`}
                  className="ai-btn-primary"
                  onClick={() => setActiveModalTool(null)}
                >
                  <span>Read Full Detailed Guide</span>
                  <ChevronRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
