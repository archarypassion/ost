import { ImageResponse } from 'next/og';
import { SITE_NAME } from '@/lib/tools-catalog';

export const alt = `${SITE_NAME} — 50 Open-Source AI Tools & Hugging Face Guide`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #0b1120 0%, #111b33 55%, #0f172a 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '12px',
              background: '#2563eb',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 800,
            }}
          >
            AI
          </div>
          <span style={{ fontSize: '28px', fontWeight: 700, color: '#e2e8f0' }}>
            {SITE_NAME}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '980px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#ffffff',
            }}
          >
            50 Open-Source AI Tools &amp; Hugging Face Ecosystem
          </div>
          <div style={{ fontSize: '28px', color: '#94a3b8', lineHeight: 1.4 }}>
            Architecture specs, VRAM guides, install commands &amp; self-hosted alternatives.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', fontSize: '20px', fontWeight: 600 }}>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(245, 158, 11, 0.2)',
              border: '1px solid rgba(251, 191, 36, 0.45)',
              color: '#fcd34d',
            }}
          >
            Hugging Face Hub
          </div>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(37, 99, 235, 0.22)',
              border: '1px solid rgba(96, 165, 250, 0.45)',
              color: '#93c5fd',
            }}
          >
            Local LLMs &amp; Fine-Tuning
          </div>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(16, 185, 129, 0.18)',
              border: '1px solid rgba(52, 211, 153, 0.45)',
              color: '#6ee7b7',
            }}
          >
            Agents, RAG &amp; Multimodal
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
