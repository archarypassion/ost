'use client';

import Link from 'next/link';
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/tools-catalog';

const FOOTER_DIAGNOSTIC_TOOLS = [
  { slug: 'on-page-seo', name: 'On-Page SEO Checker' },
  { slug: 'mobile-friendly', name: 'Mobile Friendly Test' },
  { slug: 'schema-checker', name: 'Schema Markup Checker' },
  { slug: 'sitemap-checker', name: 'XML Sitemap Checker' },
  { slug: 'ssl-checker', name: 'SSL Certificate Checker' },
];

const FOOTER_DIRECTORY_LINKS = [
  { href: '/directory', label: 'Open Source Directory' },
  { href: '/directory/alternatives', label: 'SaaS Alternatives Matrix' },
  { href: '/directory/sector/ai-llms', label: 'Local AI & LLMs' },
  { href: '/directory/sector/cloud-devops', label: 'Cloud & DevOps' },
  { href: '/directory/sector/databases', label: 'Open-Source Databases' },
];

export default function LandingSiteFooter() {
  return (
    <footer className="landing-footer">
      <div className="footer-top">
        <div className="footer-col">
          <h4>SEO &amp; Web Tools</h4>
          {FOOTER_DIAGNOSTIC_TOOLS.map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}`}>
              {t.name}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <h4>Open Source Directory</h4>
          {FOOTER_DIRECTORY_LINKS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('open-consent-settings'));
              }
            }}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              textAlign: 'left',
              font: 'inherit',
              fontSize: '0.875rem',
            }}
          >
            Cookie Preferences
          </button>
          <a href={`mailto:${CONTACT_EMAIL}`}>Help: {CONTACT_EMAIL}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </span>
        <div className="footer-bottom-links">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('open-consent-settings'));
              }
            }}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              font: 'inherit',
              fontSize: '0.8125rem',
            }}
          >
            Privacy &amp; Cookie Settings
          </button>
        </div>
      </div>
    </footer>
  );
}
