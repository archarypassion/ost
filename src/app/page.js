import LandingSiteNav from '@/components/LandingSiteNav';
import LandingSiteFooter from '@/components/LandingSiteFooter';
import AiHubExplorer from '@/components/AiHubExplorer';
import { AI_TOOLS, getAiDirectoryStats, getSiteUrl, SITE_NAME } from '@/lib/tools-catalog';

const stats = getAiDirectoryStats();

export const metadata = {
  title: {
    absolute: `50 Best Open-Source AI Tools & Hugging Face Guide · ${SITE_NAME}`,
  },
  description: `Explore ${stats.totalTools} curated open-source AI tools across ${stats.totalSectors} categories — Hugging Face frameworks, local LLM inference (Ollama, vLLM, llama.cpp), fine-tuning, AI agents, RAG, image/video & voice AI.`,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `50 Open-Source AI Tools & Hugging Face Projects · ${SITE_NAME}`,
    description: `Detailed guides, VRAM hardware specs, Hugging Face Hub compatibility, and install snippets for 50 open-source AI tools.`,
    url: getSiteUrl(),
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `50 Open-Source AI Tools · ${SITE_NAME}`,
    description: `Detailed technical specs, Hugging Face Hub links & install commands for 50 open-source AI projects.`,
    images: ['/opengraph-image'],
  },
};

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: siteUrl,
        description: metadata.description,
      },
      {
        '@type': 'ItemList',
        name: '50 Curated Open-Source AI Tools',
        numberOfItems: AI_TOOLS.length,
        itemListElement: AI_TOOLS.slice(0, 15).map((t, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t.name,
          url: `${siteUrl}/tools/${t.slug}`,
        })),
      },
    ],
  };

  return (
    <div className="landing-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingSiteNav />
      <AiHubExplorer />
      <LandingSiteFooter />
    </div>
  );
}
