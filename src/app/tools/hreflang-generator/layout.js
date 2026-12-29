import { buildToolMetadata, buildToolJsonLd } from '@/lib/tool-metadata';

export const metadata = buildToolMetadata('hreflang-generator');

export default function ToolLayout({ children }) {
  const jsonLd = buildToolJsonLd('hreflang-generator');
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
