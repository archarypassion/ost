'use client';

import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED, SITE_NAME } from '@/lib/tools-catalog';

const mailLegal = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} — terms`)}`;

export default function TermsPage() {
  return (
    <LegalPageShell>
      <article className="tool-article" style={{ width: '100%' }}>
        <h1>Terms of Service</h1>
        <p>Last updated: {LEGAL_LAST_UPDATED}</p>

        <p>
          These terms govern your use of {SITE_NAME}. By accessing the site, you agree to these
          terms.
        </p>

        <h2>1. Informational Directory</h2>
        <p>
          {SITE_NAME} is an informational directory documenting third-party open-source AI tools,
          models, and libraries. Software licenses, hardware requirements, and API behavior are
          controlled by each upstream maintainer and may change over time. See our{' '}
          <Link href="/disclaimer" style={{ color: 'var(--accent-color)' }}>
            Disclaimer
          </Link>
          .
        </p>

        <h2>2. Acceptable Use</h2>
        <ul>
          <li>Do not use the website in violation of applicable laws.</li>
          <li>Do not attempt to disrupt, overload, or abuse hosting infrastructure.</li>
          <li>Do not scrape or mirror site content in bulk in a way that degrades availability.</li>
        </ul>

        <h2>3. Intellectual Property</h2>
        <p>
          Original site copy, curation, and UI design belong to {SITE_NAME}. Third-party project
          names, trademarks, and open-source software belong to their respective owners and
          contributors.
        </p>

        <h2>4. Limitation of Liability</h2>
        <p>
          The site is provided &ldquo;as is&rdquo; without warranties of any kind. To the fullest
          extent permitted by law, {SITE_NAME} is not liable for damages arising from installing,
          deploying, or relying on third-party AI software listed in this directory.
        </p>

        <h2>5. Contact</h2>
        <p>
          Questions:{' '}
          <a href={mailLegal} style={{ color: 'var(--accent-color)' }}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </article>
    </LegalPageShell>
  );
}
