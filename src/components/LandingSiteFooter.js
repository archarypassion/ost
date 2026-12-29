'use client';

import Link from 'next/link';
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/tools-catalog';

const FEATURED_AI_TOOLS = [
  { slug: 'transformers', name: 'Hugging Face Transformers' },
  { slug: 'ollama', name: 'Ollama' },
  { slug: 'vllm', name: 'vLLM' },
  { slug: 'comfyui', name: 'ComfyUI' },
  { slug: 'smolagents', name: 'Hugging Face smolagents' },
];

const FEATURED_SECTORS = [
  { href: '/sectors/huggingface-ecosystem', label: 'Hugging Face Ecosystem' },
  { href: '/sectors/inference-gateways', label: 'Local LLM Inference' },
  { href: '/sectors/fine-tuning-optimization', label: 'Fine-Tuning & QLoRA' },
  { href: '/alternatives', label: 'SaaS AI Alternatives' },
  { href: '/stacks', label: 'Curated AI Blueprints' },
];

export default function LandingSiteFooter() {
  return (
    <footer className="landing-footer">
      <div className="footer-top">
        <div className="footer-col">
          <h4>Top Open-Source AI Tools</h4>
          {FEATURED_AI_TOOLS.map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}`}>
              {t.name}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <h4>Browse Categories</h4>
          {FEATURED_SECTORS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <h4>Site &amp; Legal</h4>
          <Link href="/about">About</Link>
          <Link href="/contact">Submit an AI Tool</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>Contact: {CONTACT_EMAIL}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {SITE_NAME} — Open-Source AI Tools &amp; Hugging Face Hub
          Directory.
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
