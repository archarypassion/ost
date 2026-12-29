"use client";

import { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  Sparkles,
  Star,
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
  Wrench,
} from 'lucide-react';
import {
  TOOLS_REGISTRY,
  SECTORS,
  ALTERNATIVES_MATRIX,
  CURATED_STACKS,
  getDatabaseStats,
  getPopulatedSectors,
  searchDatabase,
} from '@/lib/database';

export default function DirectoryExplorerClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('all');
  const [selectedLicense, setSelectedLicense] = useState('all');
  const [selectedSort, setSelectedSort] = useState('stars');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table' | 'migration' | 'stacks'
  const [activeModalTool, setActiveModalTool] = useState(null);
  const [modalTab, setModalTab] = useState('overview');
  const [copiedSlug, setCopiedSlug] = useState(null);
  const searchInputRef = useRef(null);

  const stats = useMemo(() => getDatabaseStats(), []);
  const activeSectors = useMemo(() => {
    const allOption = SECTORS.find((s) => s.slug === 'all');
    return allOption ? [allOption, ...getPopulatedSectors()] : getPopulatedSectors();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === '/' && document.activeElement !== searchInputRef.current) {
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
    return searchDatabase({
      query: searchQuery,
      sector: selectedSector,
      license: selectedLicense,
      sort: selectedSort,
    });
  }, [searchQuery, selectedSector, selectedLicense, selectedSort]);

  const sectorCounts = useMemo(() => {
    const counts = { all: TOOLS_REGISTRY.length };
    TOOLS_REGISTRY.forEach((t) => {
      counts[t.sectorSlug] = (counts[t.sectorSlug] || 0) + 1;
    });
    return counts;
  }, []);

  const copyToClipboard = (text, slug) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    }
  };

  const exportDatabaseJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(TOOLS_REGISTRY, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `opensource_tools_directory_${new Date().toISOString().split('T')[0]}.json`,
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="g-hero">
        <div className="g-hero-badge">
          <Sparkles size={14} />
          <span>Curated Open Source Software Directory &amp; Alternatives Hub</span>
        </div>

        <h1 className="g-hero-title">
          The Open Source Software <span>Directory &amp; Alternatives</span>
        </h1>

        <p className="g-hero-subtitle">
          Compare {stats.totalTools} battle-tested open-source tools across {stats.totalSectors}{' '}
          tech sectors — local AI, cloud DevOps, databases, analytics, and self-hosted replacements
          for expensive SaaS platforms.
        </p>

        {/* Search Bar */}
        <div className="g-search-wrapper">
          <div className="g-search-bar">
            <Search size={20} className="g-search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              className="g-search-input"
              placeholder="Search open-source tools, stack, or proprietary competitor (e.g. Figma, Zapier, Ollama, Postgres)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search open source directory"
            />
            {searchQuery ? (
              <button
                type="button"
                className="g-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            ) : (
              <div className="g-search-kbd">Ctrl K</div>
            )}
          </div>
        </div>

        {/* Live Metrics Banner */}
        <div className="db-metrics-banner">
          <div className="db-metric-card">
            <div className="db-metric-value">{stats.totalTools}</div>
            <div className="db-metric-label">Indexed Projects</div>
          </div>
          <div className="db-metric-card">
            <div className="db-metric-value">{stats.formattedStars}</div>
            <div className="db-metric-label">GitHub Stars Tracked</div>
          </div>
          <div className="db-metric-card">
            <div className="db-metric-value">{stats.totalSectors}</div>
            <div className="db-metric-label">Tech Sectors Covered</div>
          </div>
          <div className="db-metric-card">
            <div className="db-metric-value" style={{ color: 'var(--g-green)' }}>
              {stats.totalAlternatives}
            </div>
            <div className="db-metric-label">SaaS Replacements</div>
          </div>
        </div>
      </section>

      {/* Main Directory Controls Bar */}
      <div className="g-controls-bar" id="database-explorer">
        <div className="db-view-switcher" role="tablist" aria-label="Directory View Switcher">
          <button
            type="button"
            className={`db-view-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            <LayoutGrid size={15} />
            <span>Card Directory</span>
          </button>
          <button
            type="button"
            className={`db-view-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            <TableIcon size={15} />
            <span>Comparison Table</span>
          </button>
          <button
            type="button"
            className={`db-view-btn ${viewMode === 'migration' ? 'active' : ''}`}
            onClick={() => setViewMode('migration')}
          >
            <ArrowRightLeft size={15} />
            <span>Migration Index</span>
          </button>
          <button
            type="button"
            className={`db-view-btn ${viewMode === 'stacks' ? 'active' : ''}`}
            onClick={() => setViewMode('stacks')}
          >
            <Blocks size={15} />
            <span>Curated Stacks</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <Link
            href="/directory/alternatives"
            className="g-card-btn-secondary"
            style={{ padding: '7px 14px', fontSize: '0.8125rem' }}
          >
            <ArrowRightLeft size={14} />
            <span>All SaaS Alternatives</span>
          </Link>
          <button
            type="button"
            className="g-card-btn-secondary"
            style={{ padding: '7px 14px', fontSize: '0.8125rem' }}
            onClick={exportDatabaseJSON}
            title="Download directory dataset as JSON"
          >
            <Download size={14} />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Secondary Controls: Sector Chips & Filters */}
      {(viewMode === 'cards' || viewMode === 'table') && (
        <div style={{ maxWidth: '1280px', margin: '18px auto 0', padding: '0 24px' }}>
          <div className="g-filter-chips" role="tablist" aria-label="Sector filter">
            {activeSectors.map((sec) => (
              <button
                key={sec.slug}
                type="button"
                role="tab"
                aria-selected={selectedSector === sec.slug}
                className={`g-filter-chip ${selectedSector === sec.slug ? 'active' : ''}`}
                onClick={() => setSelectedSector(sec.slug)}
              >
                <span>{sec.name}</span>
                <span style={{ opacity: 0.72, fontSize: '0.72rem' }}>
                  ({sectorCounts[sec.slug] || 0})
                </span>
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginTop: '14px',
              paddingTop: '14px',
              borderTop: '1px solid var(--g-divider)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.8125rem',
                  color: 'var(--g-text-secondary)',
                }}
              >
                <Filter size={14} />
                <span>License:</span>
                <select
                  value={selectedLicense}
                  onChange={(e) => setSelectedLicense(e.target.value)}
                  style={{
                    padding: '4px 8px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--g-border)',
                    background: 'var(--g-surface)',
                    fontSize: '0.8125rem',
                    color: 'var(--g-text-primary)',
                  }}
                >
                  <option value="all">All Licenses</option>
                  <option value="permissive">Permissive (MIT / Apache / BSD)</option>
                  <option value="copyleft">Copyleft (GPL / AGPL / MPL)</option>
                  <option value="mit">MIT Only</option>
                  <option value="apache">Apache 2.0 Only</option>
                  <option value="agpl">AGPL Only</option>
                </select>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.8125rem',
                  color: 'var(--g-text-secondary)',
                }}
              >
                <ArrowUpDown size={14} />
                <span>Sort By:</span>
                <select
                  value={selectedSort}
                  onChange={(e) => setSelectedSort(e.target.value)}
                  style={{
                    padding: '4px 8px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--g-border)',
                    background: 'var(--g-surface)',
                    fontSize: '0.8125rem',
                    color: 'var(--g-text-primary)',
                  }}
                >
                  <option value="stars">Most GitHub Stars</option>
                  <option value="name">Alphabetical (A–Z)</option>
                  <option value="year">Newest Release Year</option>
                </select>
              </div>

              {selectedSector !== 'all' && (
                <Link
                  href={`/directory/sector/${selectedSector}`}
                  style={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--g-blue-text)',
                  }}
                >
                  Open dedicated sector guide →
                </Link>
              )}
            </div>

            <div className="g-tools-count">
              Showing <strong>{filteredTools.length}</strong> of {TOOLS_REGISTRY.length} open-source
              tools
            </div>
          </div>
        </div>
      )}

      {/* VIEW 1: Card Directory */}
      {viewMode === 'cards' && (
        <main className="g-tools-section">
          {filteredTools.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                background: 'var(--g-surface)',
                border: '1px solid var(--g-border)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <Info size={40} color="var(--g-text-muted)" style={{ marginBottom: '12px' }} />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '6px' }}>
                No tools matched your criteria
              </h2>
              <p style={{ color: 'var(--g-text-secondary)', marginBottom: '16px' }}>
                Try clearing your search query or selecting a different tech sector.
              </p>
              <button
                type="button"
                className="g-card-btn-primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSector('all');
                  setSelectedLicense('all');
                }}
              >
                Reset Directory Filters
              </button>
            </div>
          ) : (
            <div className="g-tools-grid">
              {filteredTools.map((tool) => (
                <article key={tool.slug} className="g-tool-card">
                  <div>
                    <div className="g-tool-header">
                      <div>
                        <h2 className="g-tool-name">
                          <Link href={`/directory/${tool.slug}`}>{tool.name}</Link>
                        </h2>
                        <Link
                          href={`/directory/sector/${tool.sectorSlug}`}
                          className="g-tool-category"
                        >
                          {tool.sector}
                        </Link>
                      </div>

                      <div className="g-tool-stats">
                        <span className="g-stat-badge g-stat-stars" title="GitHub Stars">
                          <Star size={13} fill="currentColor" />
                          <span>{tool.githubStars}</span>
                        </span>
                        <span className="g-stat-badge g-stat-license" title="License">
                          {tool.license}
                        </span>
                      </div>
                    </div>

                    <p className="g-tool-tagline">{tool.tagline}</p>

                    <div className="g-replaces-banner">
                      <span className="g-replaces-label">Replaces:</span>
                      <span className="g-replaces-val">{tool.replaces}</span>
                    </div>

                    <ul className="g-tool-features">
                      {tool.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="g-tool-feature-item">
                          <CheckCircle2 size={16} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="g-snippet-box">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          overflow: 'hidden',
                        }}
                      >
                        <Terminal
                          size={14}
                          color="var(--g-text-muted)"
                          style={{ flexShrink: 0 }}
                        />
                        <code className="g-snippet-code">{tool.dockerCommand.split('\n')[0]}</code>
                      </div>
                      <button
                        type="button"
                        className={`g-snippet-copy ${copiedSlug === tool.slug ? 'copied' : ''}`}
                        onClick={() => copyToClipboard(tool.dockerCommand, tool.slug)}
                        title="Copy Docker Run Command"
                      >
                        {copiedSlug === tool.slug ? (
                          <>
                            <Check size={13} />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="g-tool-actions">
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <Link href={`/directory/${tool.slug}`} className="g-card-btn-primary">
                        <span>Full Specs &amp; Guide</span>
                        <ChevronRight size={15} />
                      </Link>
                      <button
                        type="button"
                        className="g-card-btn-secondary"
                        onClick={() => {
                          setActiveModalTool(tool);
                          setModalTab('overview');
                        }}
                      >
                        <span>Quick View</span>
                      </button>
                    </div>

                    <a
                      href={tool.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="g-card-btn-secondary"
                      style={{ padding: '7px 10px' }}
                      title={`Visit ${tool.name} website`}
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      )}

      {/* VIEW 2: Comparison Table */}
      {viewMode === 'table' && (
        <section className="db-dense-container">
          <div className="db-dense-table-wrapper">
            <table className="db-dense-table">
              <thead>
                <tr>
                  <th>Tool Name</th>
                  <th>Tech Sector</th>
                  <th>Proprietary Replaced</th>
                  <th>License</th>
                  <th>Language</th>
                  <th>GitHub Stars</th>
                  <th>Docker One-Liner</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTools.map((tool) => (
                  <tr key={tool.slug}>
                    <td>
                      <Link
                        href={`/directory/${tool.slug}`}
                        style={{ fontWeight: 700, color: 'var(--g-blue-text)' }}
                      >
                        {tool.name}
                      </Link>
                    </td>
                    <td>
                      <Link
                        href={`/directory/sector/${tool.sectorSlug}`}
                        style={{ fontSize: '0.8rem', color: 'var(--g-text-secondary)' }}
                      >
                        {tool.sector}
                      </Link>
                    </td>
                    <td>
                      <span
                        style={{ color: 'var(--g-red-text)', fontWeight: 600, fontSize: '0.8rem' }}
                      >
                        {tool.replaces}
                      </span>
                    </td>
                    <td>
                      <span className="g-stat-badge g-stat-license" style={{ fontSize: '0.72rem' }}>
                        {tool.license}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 600, fontSize: '0.78rem' }}>{tool.language}</span>
                    </td>
                    <td>
                      <span className="g-stat-badge g-stat-stars" style={{ fontSize: '0.75rem' }}>
                        ★ {tool.githubStars}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`g-snippet-copy ${copiedSlug === tool.slug ? 'copied' : ''}`}
                        onClick={() => copyToClipboard(tool.dockerCommand, tool.slug)}
                        title={tool.dockerCommand}
                        style={{ fontSize: '0.72rem' }}
                      >
                        {copiedSlug === tool.slug ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copiedSlug === tool.slug ? 'Copied' : 'Copy CLI'}</span>
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <Link
                          href={`/directory/${tool.slug}`}
                          className="g-card-btn-secondary"
                          style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                        >
                          Specs
                        </Link>
                        <a
                          href={tool.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="g-card-btn-secondary"
                          style={{ padding: '4px 8px' }}
                          title="Website"
                        >
                          <ArrowUpRight size={13} />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* VIEW 3: The Great Migration Index */}
      {viewMode === 'migration' && (
        <section style={{ maxWidth: '1280px', margin: '24px auto 0', padding: '0 24px 64px' }}>
          <div className="g-section-header">
            <h2 className="g-section-title">The Great Migration Index</h2>
            <p className="g-section-subtitle">
              Proprietary SaaS platforms vs. their top self-hosted &amp; open-source replacements.
            </p>
          </div>

          <div className="db-migration-grid">
            {ALTERNATIVES_MATRIX.map((item, idx) => (
              <div key={idx} className="db-migration-card">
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
                    Category: {item.category}
                  </span>

                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--g-text-secondary)',
                      lineHeight: '1.5',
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
                  <span style={{ fontSize: '0.78rem', color: 'var(--g-green-text)', fontWeight: 700 }}>
                    Est. Savings: {item.savingsEstimate}
                  </span>
                  <Link
                    href={`/directory/${item.heroSlug}`}
                    className="g-card-btn-primary"
                    style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                  >
                    <span>Explore Hero</span>
                    <ChevronRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW 4: Curated Stacks */}
      {viewMode === 'stacks' && (
        <section style={{ maxWidth: '1280px', margin: '24px auto 0', padding: '0 24px 64px' }}>
          <div className="g-section-header">
            <h2 className="g-section-title">Curated Architecture Stacks</h2>
            <p className="g-section-subtitle">
              Production-ready open-source stacks for local AI, self-hosted homelabs, and SaaS apps.
            </p>
          </div>

          <div className="db-stacks-grid">
            {CURATED_STACKS.map((stack) => (
              <div key={stack.id} className="db-stack-card">
                <div>
                  <h3 className="db-stack-title">{stack.title}</h3>
                  <p className="db-stack-tagline">{stack.tagline}</p>

                  <ul className="db-stack-tools-list">
                    {stack.tools.map((t, idx) => (
                      <li key={idx} className="db-stack-tool-item">
                        <Link
                          href={`/directory/${t.slug}`}
                          style={{ fontWeight: 700, color: 'var(--g-blue-text)' }}
                        >
                          {t.name}
                        </Link>
                        <span style={{ color: 'var(--g-text-secondary)', fontSize: '0.75rem', textAlign: 'right' }}>
                          {t.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    padding: '12px',
                    background: 'var(--g-blue-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(26, 115, 232, 0.2)',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: 'var(--g-blue-text)', fontWeight: 600 }}>
                    Highlight: {stack.highlight}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Server-Crawlable Sector Index + Cross-Link to Online Utilities */}
      <section
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px 64px',
        }}
      >
        <div className="g-content-card">
          <h2>Browse Open-Source Tools by Tech Sector</h2>
          <p>
            Jump straight into any dedicated category page to compare GitHub stars, licenses, and
            Docker quickstarts:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
            {getPopulatedSectors().map((sec) => (
              <Link
                key={sec.slug}
                href={`/directory/sector/${sec.slug}`}
                className="g-card-btn-secondary"
              >
                <span>{sec.name}</span>
                <span style={{ opacity: 0.7 }}>({sectorCounts[sec.slug] || 0})</span>
              </Link>
            ))}
          </div>

          <div
            style={{
              borderTop: '1px solid var(--g-divider)',
              paddingTop: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Wrench size={18} color="var(--g-blue)" />
              <span style={{ fontSize: '0.92rem', color: 'var(--g-text-secondary)' }}>
                Need to audit a live website? Try our free online SEO, SSL, DNS &amp; developer
                utilities.
              </span>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Link href="/tools/on-page-seo" className="g-card-btn-primary">
                On-Page SEO Checker
              </Link>
              <Link href="/tools/ssl-checker" className="g-card-btn-secondary">
                SSL Checker
              </Link>
              <Link href="/tools/schema-checker" className="g-card-btn-secondary">
                Schema Checker
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {activeModalTool && (
        <div className="g-modal-backdrop" onClick={() => setActiveModalTool(null)}>
          <div className="g-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="g-modal-header">
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--g-text-primary)', margin: 0 }}>
                  {activeModalTool.name}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--g-text-secondary)' }}>
                    {activeModalTool.sector}
                  </span>
                  <span>•</span>
                  <span className="g-stat-badge g-stat-stars">★ {activeModalTool.githubStars}</span>
                  <span className="g-stat-badge g-stat-license">{activeModalTool.license}</span>
                </div>
              </div>

              <button
                type="button"
                className="g-modal-close"
                onClick={() => setActiveModalTool(null)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <div className="g-modal-body">
              <div className="g-modal-tabs">
                <button
                  type="button"
                  className={`g-modal-tab ${modalTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setModalTab('overview')}
                >
                  Overview
                </button>
                <button
                  type="button"
                  className={`g-modal-tab ${modalTab === 'quickstart' ? 'active' : ''}`}
                  onClick={() => setModalTab('quickstart')}
                >
                  Docker Deployment
                </button>
                <button
                  type="button"
                  className={`g-modal-tab ${modalTab === 'features' ? 'active' : ''}`}
                  onClick={() => setModalTab('features')}
                >
                  Capabilities
                </button>
                <button
                  type="button"
                  className={`g-modal-tab ${modalTab === 'specs' ? 'active' : ''}`}
                  onClick={() => setModalTab('specs')}
                >
                  Tech Specs
                </button>
              </div>

              {modalTab === 'overview' && (
                <div>
                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: 'var(--g-text-secondary)',
                      lineHeight: '1.65',
                      marginBottom: '16px',
                    }}
                  >
                    {activeModalTool.fullDescription}
                  </p>
                  <div
                    style={{
                      background: 'var(--g-surface-variant)',
                      padding: '16px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--g-border)',
                    }}
                  >
                    <h4
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        color: 'var(--g-text-primary)',
                        marginBottom: '6px',
                      }}
                    >
                      Replaces Proprietary Software:
                    </h4>
                    <span style={{ color: 'var(--g-red-text)', fontWeight: 600 }}>
                      {activeModalTool.replaces}
                    </span>
                  </div>
                </div>
              )}

              {modalTab === 'quickstart' && (
                <div>
                  <h4
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--g-text-secondary)',
                      marginBottom: '8px',
                    }}
                  >
                    1-Click Docker Command:
                  </h4>
                  <div className="g-code-block">
                    <pre>
                      <code>{activeModalTool.dockerCommand}</code>
                    </pre>
                    <button
                      type="button"
                      className={`g-snippet-copy ${copiedSlug === activeModalTool.slug ? 'copied' : ''}`}
                      style={{ position: 'absolute', top: '10px', right: '10px' }}
                      onClick={() => copyToClipboard(activeModalTool.dockerCommand, activeModalTool.slug)}
                    >
                      {copiedSlug === activeModalTool.slug ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedSlug === activeModalTool.slug ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  {activeModalTool.cliInstall && (
                    <>
                      <h4
                        style={{
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          color: 'var(--g-text-secondary)',
                          marginBottom: '8px',
                          marginTop: '16px',
                        }}
                      >
                        CLI Installation:
                      </h4>
                      <div className="g-code-block">
                        <pre>
                          <code>{activeModalTool.cliInstall}</code>
                        </pre>
                      </div>
                    </>
                  )}
                </div>
              )}

              {modalTab === 'features' && (
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeModalTool.features.map((feat, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        fontSize: '0.9rem',
                        color: 'var(--g-text-secondary)',
                        lineHeight: '1.5',
                      }}
                    >
                      <CheckCircle2
                        size={18}
                        color="var(--g-green)"
                        style={{ flexShrink: 0, marginTop: '2px' }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              {modalTab === 'specs' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: '1px solid var(--g-divider)',
                    }}
                  >
                    <span style={{ color: 'var(--g-text-secondary)', fontSize: '0.875rem' }}>
                      Primary Language
                    </span>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                      {activeModalTool.language}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: '1px solid var(--g-divider)',
                    }}
                  >
                    <span style={{ color: 'var(--g-text-secondary)', fontSize: '0.875rem' }}>
                      Tech Stack
                    </span>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                      {activeModalTool.techStack.join(', ')}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: '1px solid var(--g-divider)',
                    }}
                  >
                    <span style={{ color: 'var(--g-text-secondary)', fontSize: '0.875rem' }}>
                      License Type
                    </span>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                      {activeModalTool.licenseType} ({activeModalTool.license})
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
                    <span style={{ color: 'var(--g-text-secondary)', fontSize: '0.875rem' }}>
                      Difficulty
                    </span>
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        color: 'var(--g-blue-text)',
                      }}
                    >
                      {activeModalTool.difficulty}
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
                  gap: '12px',
                  marginTop: '24px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--g-divider)',
                }}
              >
                <div style={{ display: 'flex', gap: '10px' }}>
                  <a
                    href={activeModalTool.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="g-card-btn-secondary"
                  >
                    <span>Website</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={activeModalTool.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="g-card-btn-secondary"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                <Link
                  href={`/directory/${activeModalTool.slug}`}
                  className="g-card-btn-primary"
                  onClick={() => setActiveModalTool(null)}
                >
                  <span>Open Full Guide</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
