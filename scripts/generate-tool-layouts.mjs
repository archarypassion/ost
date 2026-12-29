import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOOLS } from '../src/lib/tools-catalog.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

function layoutContent(slug) {
  return [
    "import { buildToolMetadata, buildToolJsonLd } from '@/lib/tool-metadata';",
    '',
    `export const metadata = buildToolMetadata('${slug}');`,
    '',
    'export default function ToolLayout({ children }) {',
    `  const jsonLd = buildToolJsonLd('${slug}');`,
    '  return (',
    '    <>',
    '      {jsonLd && (',
    '        <script',
    '          type="application/ld+json"',
    '          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}',
    '        />',
    '      )}',
    '      {children}',
    '    </>',
    '  );',
    '}',
    '',
  ].join('\n');
}

let written = 0;
for (const tool of TOOLS) {
  const dir = path.join(root, 'src', 'app', 'tools', tool.slug);
  const file = path.join(dir, 'layout.js');
  if (!fs.existsSync(dir)) {
    console.warn('skip missing dir', tool.slug);
    continue;
  }
  fs.writeFileSync(file, layoutContent(tool.slug));
  written += 1;
}

const dynFile = path.join(root, 'src', 'app', 'tools', '[toolSlug]', 'layout.js');
fs.writeFileSync(
  dynFile,
  [
    "import { buildToolMetadata } from '@/lib/tool-metadata';",
    '',
    'export async function generateMetadata({ params }) {',
    '  const { toolSlug } = await params;',
    '  return buildToolMetadata(toolSlug);',
    '}',
    '',
    'export default function ToolSlugLayout({ children }) {',
    '  return children;',
    '}',
    '',
  ].join('\n'),
);

console.log(`Generated ${written} tool layout.js files + [toolSlug]/layout.js`);
