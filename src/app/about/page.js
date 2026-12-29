'use client';

import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { getAiDirectoryStats, SITE_NAME } from '@/lib/tools-catalog';

export default function AboutPage() {
  const stats = getAiDirectoryStats();

  return (
    <LegalPageShell>
      <article className="tool-article" style={{ width: '100%' }}>
        <h1>About {SITE_NAME}</h1>
        <p>
          {SITE_NAME} is an independent open-source AI engineering directory indexing{' '}
          <strong>{stats.totalTools} verified open-source AI projects</strong> across{' '}
          {stats.totalSectors} categories — from Hugging Face foundational libraries and local LLM
          inference engines to fine-tuning suites, RAG frameworks, autonomous coding agents, and
          multimodal voice/video models.
        </p>

        <h2>What Every Tool Page Covers</h2>
        <p>
          Instead of shallow one-sentence summaries, every project entry documents real architecture
          highlights, Hugging Face Hub compatibility, hardware VRAM and RAM requirements, verified
          open-source licensing terms, working install and quickstart snippets, and honest
          engineering trade-offs.
        </p>

        <h2>Why Open-Source AI</h2>
        <p>
          Open-weights models and open-source AI tooling empower developers and organizations to run
          models privately on their own hardware, inspect training and inference code, avoid
          unpredictable SaaS pricing, and retain full control over proprietary data.
        </p>

        <h2>Suggest a Project or Update</h2>
        <p>
          Notice a license change, updated repo link, or an active open-source AI tool missing from
          our list? Reach out on our{' '}
          <Link href="/contact" style={{ color: 'var(--accent-color)' }}>
            Contact page
          </Link>
          .
        </p>

        <p style={{ marginTop: '2rem', display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          <Link href="/" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>
            Explore All 50 AI Tools →
          </Link>
          <Link href="/sectors/huggingface-ecosystem" style={{ color: 'var(--accent-color)', fontWeight: 600 }}>
            Hugging Face Ecosystem →
          </Link>
        </p>
      </article>
    </LegalPageShell>
  );
}
