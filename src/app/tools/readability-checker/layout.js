import { buildToolMetadata, buildToolJsonLd } from '@/lib/tool-metadata';

export const metadata = buildToolMetadata('readability-checker');

export default function ToolLayout({ children }) {
  const jsonLd = buildToolJsonLd('readability-checker');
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
