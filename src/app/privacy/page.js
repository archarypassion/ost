'use client';

import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED, SITE_NAME } from '@/lib/tools-catalog';

const mailPrivacy = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} — privacy`)}`;

export default function PrivacyPage() {
  return (
    <LegalPageShell>
      <article className="tool-article" style={{ width: '100%' }}>
        <h1>Privacy Policy</h1>
        <p>Last updated: {LEGAL_LAST_UPDATED}</p>

        <p>
          This policy explains how {SITE_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles
          information when you browse our open-source AI tools directory. By using the site, you
          agree to this policy along with our{' '}
          <Link href="/terms" style={{ color: 'var(--accent-color)' }}>
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/disclaimer" style={{ color: 'var(--accent-color)' }}>
            Disclaimer
          </Link>
          .
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          <strong>Server &amp; analytics logs.</strong> Our hosting provider may log standard
          technical request details (such as IP address, browser user agent, and pages visited) to
          maintain reliability, prevent abuse, and understand aggregate usage.
        </p>
        <p>
          <strong>Browser storage.</strong> Search filters and theme preference (light/dark mode) run
          in your browser. Theme and cookie consent choices are stored locally in `localStorage` and
          are not tied to user accounts (we have no accounts or logins).
        </p>

        <h2>2. Cookies &amp; Advertising Partners</h2>
        <p>
          We may use cookies or similar identifiers for site preferences, analytics, and advertising
          (such as Google AdSense where configured), governed by your consent preferences in our CMP
          banner. You can revisit your choices anytime via &ldquo;Privacy &amp; Cookie
          Settings&rdquo; in the footer.
        </p>

        <h2>3. External Links</h2>
        <p>
          Directory entries link to external GitHub repositories, Hugging Face Hub pages, and
          project documentation websites. Those external sites maintain their own privacy policies.
        </p>

        <h2>4. Children</h2>
        <p>
          {SITE_NAME} is not directed at children under 13, and we do not knowingly collect personal
          information from children.
        </p>

        <h2>5. Contact</h2>
        <p>
          Privacy inquiries:{' '}
          <a href={mailPrivacy} style={{ color: 'var(--accent-color)' }}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </article>
    </LegalPageShell>
  );
}
