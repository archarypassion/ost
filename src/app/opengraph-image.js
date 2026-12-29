import { ImageResponse } from 'next/og';
import { SITE_NAME } from '@/lib/tools-catalog';

export const alt = `${SITE_NAME} — Free SEO Tools & Open Source Directory`;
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
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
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
            OST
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
            Free SEO Diagnostics &amp; Open-Source Software Hub
          </div>
          <div style={{ fontSize: '28px', color: '#94a3b8', lineHeight: 1.4 }}>
            51 instant web &amp; SEO tools + 40 curated self-hosted alternatives. Zero sign-up.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', fontSize: '20px', fontWeight: 600 }}>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(37, 99, 235, 0.2)',
              border: '1px solid rgba(96, 165, 250, 0.4)',
              color: '#93c5fd',
            }}
          >
            On-Page SEO &amp; Schema
          </div>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(52, 211, 153, 0.4)',
              color: '#6ee7b7',
            }}
          >
            SSL, DNS &amp; Domain Info
          </div>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(139, 92, 246, 0.2)',
              border: '1px solid rgba(167, 139, 250, 0.4)',
              color: '#c4b5fd',
            }}
          >
            Open Source Directory
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
