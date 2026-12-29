'use client';

import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED, SITE_NAME } from '@/lib/tools-catalog';

const mailHelp = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} — disclaimer`)}`;

export default function DisclaimerPage() {
  return (
    <LegalPageShell>
      <article className="tool-article" style={{ width: '100%' }}>
        <h1>Disclaimer</h1>
        <p>Last updated: {LEGAL_LAST_UPDATED}</p>

        <h2>General Information Only</h2>
        <p>
          Technical guides, installation commands, hardware estimates, and license notes on{' '}
          {SITE_NAME} are provided for educational and informational purposes only. Upstream AI
          repositories evolve rapidly; always verify current installation steps, security
          advisories, and license obligations directly in the official repository before deploying
          to production.
        </p>

        <h2>Open-Source &amp; Model Licensing</h2>
        <p>
          We categorize tools (e.g., Permissive, Copyleft, Source-Available) to help developers
          navigate choices quickly, but nothing on this site constitutes legal advice. Note also
          that a permissive library (such as Apache-2.0 Transformers or Diffusers) may download model
          weights from Hugging Face Hub governed by separate model-specific licenses.
        </p>

        <h2>No Warranty</h2>
        <p>
          All content is provided &ldquo;as is&rdquo; without warranties of completeness or fitness
          for a particular purpose. See our{' '}
          <Link href="/terms" style={{ color: 'var(--accent-color)' }}>
            Terms of Service
          </Link>
          .
        </p>

        <h2>Contact</h2>
        <p>
          Report outdated information via{' '}
          <a href={mailHelp} style={{ color: 'var(--accent-color)' }}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </article>
    </LegalPageShell>
  );
}
