'use client';

import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/tools-catalog';

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} — Inquiry & Tool Suggestion`)}`;

export default function ContactPage() {
  return (
    <LegalPageShell>
      <article className="tool-article" style={{ width: '100%' }}>
        <h1>Contact</h1>
        <p>
          We welcome questions about our diagnostic utilities, feedback on results, and open-source
          project suggestions for our software directory.
        </p>

        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            padding: '2rem',
            borderRadius: '8px',
            border: '1px solid var(--border-color)',
            marginTop: '2rem',
          }}
        >
          <h2 style={{ marginTop: 0 }}>Help, Submissions &amp; General Inquiries</h2>
          <p style={{ marginBottom: 0 }}>
            Email:{' '}
            <a href={mailto} style={{ color: 'var(--accent-color, #1A73E8)' }}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <h2 style={{ marginTop: '2rem' }}>Suggest an Open-Source Project</h2>
        <p>
          Want to recommend a project for our{' '}
          <Link href="/directory" style={{ color: 'var(--accent-color, #1A73E8)' }}>
            Open Source Directory
          </Link>
          ? Include the repository URL, license, and what proprietary tool it replaces.
        </p>

        <h2>Privacy and Data</h2>
        <p>
          For privacy-related requests (including questions about how we handle URLs you scan),
          email the address above with a subject line such as &ldquo;Privacy&rdquo; or &ldquo;Data
          question&rdquo;. See our{' '}
          <Link href="/privacy" style={{ color: 'var(--accent-color, #1A73E8)' }}>
            Privacy Policy
          </Link>
          .
        </p>

        <h2>Bugs and Feature Ideas</h2>
        <p>
          If a diagnostic tool looks off, include the tool name, sample input (if safe to share), and
          what you expected versus what you saw.
        </p>
      </article>
    </LegalPageShell>
  );
}
