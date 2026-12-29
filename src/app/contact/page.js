'use client';

import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/tools-catalog';

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} — Open-Source AI Tool Submission`)}`;

export default function ContactPage() {
  return (
    <LegalPageShell>
      <article className="tool-article" style={{ width: '100%' }}>
        <h1>Contact &amp; Tool Submissions</h1>
        <p>
          We welcome open-source AI project submissions, corrections to hardware/license details,
          and general inquiries.
        </p>

        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            padding: '1.75rem',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            marginTop: '1.5rem',
          }}
        >
          <h2 style={{ marginTop: 0 }}>Editorial &amp; Directory Submissions</h2>
          <p style={{ marginBottom: 0 }}>
            Email:{' '}
            <a href={mailto} style={{ color: 'var(--accent-color)', fontWeight: 600 }}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <h2>What to Include When Submitting an AI Tool</h2>
        <ul>
          <li>Official GitHub or Hugging Face repository URL</li>
          <li>Exact open-source license (e.g., MIT, Apache-2.0, GPL-3.0, AGPL-3.0)</li>
          <li>Hardware/VRAM profile and primary use case</li>
        </ul>

        <h2>Privacy Questions</h2>
        <p>
          For privacy-related requests, use the email above with &ldquo;Privacy&rdquo; in the
          subject line, or read our{' '}
          <Link href="/privacy" style={{ color: 'var(--accent-color)' }}>
            Privacy Policy
          </Link>
          .
        </p>
      </article>
    </LegalPageShell>
  );
}
