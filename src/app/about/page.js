'use client';

import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { SITE_NAME, TOOLS } from '@/lib/tools-catalog';
import { getDatabaseStats } from '@/lib/database';

export default function AboutPage() {
  const dirStats = getDatabaseStats();

  return (
    <LegalPageShell>
      <article className="tool-article" style={{ width: '100%' }}>
        <h1>About {SITE_NAME}</h1>
        <p>
          {SITE_NAME} brings together two developer-focused resources under one fast platform: a
          suite of <strong>{TOOLS.length} free technical SEO &amp; web diagnostics tools</strong>{' '}
          and a curated <strong>Open Source Software Directory</strong> featuring{' '}
          {dirStats.totalTools} self-hosted projects across {dirStats.totalSectors} technology
          sectors.
        </p>

        <h2>1. Live Web &amp; SEO Diagnostics</h2>
        <p>
          Our browser and server diagnostic utilities cover indexation, on-page signals, links and
          redirects, performance, SSL/TLS handshakes, DNS propagation, and everyday developer tasks
          (JSON formatting, regex testing, UUID generation) — with no sign-up required.
        </p>

        <h2>2. Open Source Software Directory</h2>
        <p>
          Our directory documents leading free and open-source software alongside Docker quickstart
          commands, licensing models, tech stacks, and side-by-side comparisons against proprietary
          SaaS platforms.
        </p>

        <h2>What we believe</h2>
        <p>
          Web tooling should be transparent: you should see exactly what was measured, what was
          inferred, and how open-source software gives teams full control without vendor lock-in.
        </p>

        <h2>Get in touch</h2>
        <p>
          For help, feedback, or open-source project submissions, visit our{' '}
          <Link href="/contact" style={{ color: 'var(--accent-color, #1A73E8)' }}>
            Contact
          </Link>{' '}
          page.
        </p>

        <p style={{ marginTop: '2rem', display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          <Link href="/tools/on-page-seo" style={{ color: 'var(--accent-color, #1A73E8)' }}>
            Browse {TOOLS.length} SEO &amp; Web Tools →
          </Link>
          <Link href="/directory" style={{ color: 'var(--accent-color, #1A73E8)' }}>
            Explore Open Source Directory →
          </Link>
        </p>
      </article>
    </LegalPageShell>
  );
}
