import { buildToolMetadata, buildToolJsonLd } from '@/lib/tool-metadata';

export const metadata = buildToolMetadata('html-entity');

export default function ToolLayout({ children }) {
  const jsonLd = buildToolJsonLd('html-entity');
  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </>
  );
}
