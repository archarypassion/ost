import { buildToolMetadata, buildToolJsonLd } from '@/lib/tool-metadata';

export const metadata = buildToolMetadata('google-index');

export default function ToolLayout({ children }) {
  const jsonLd = buildToolJsonLd('google-index');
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
