import { buildToolMetadata, buildToolJsonLd } from '@/lib/tool-metadata';

export const metadata = buildToolMetadata('favicon-checker');

export default function ToolLayout({ children }) {
  const jsonLd = buildToolJsonLd('favicon-checker');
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
