import { AI_SECTORS, getSectorBySlug } from './categories.js';
import { AI_ALTERNATIVES_MATRIX } from './alternatives.js';
import { AI_CURATED_STACKS } from './stacks.js';
import { INFERENCE_GATEWAYS_TOOLS } from './sectors/inference-gateways.js';
import { HUGGINGFACE_ECOSYSTEM_TOOLS } from './sectors/huggingface-ecosystem.js';
import { FINE_TUNING_OPTIMIZATION_TOOLS } from './sectors/fine-tuning-optimization.js';
import { CHAT_UIS_DEMOS_TOOLS } from './sectors/chat-uis-demos.js';
import { AGENTS_CODING_TOOLS } from './sectors/agents-coding.js';
import { RAG_VECTORS_TOOLS } from './sectors/rag-vectors.js';
import { MULTIMODAL_VOICE_VISION_TOOLS } from './sectors/multimodal-voice-vision.js';
import { OBSERVABILITY_EVAL_TOOLS } from './sectors/observability-eval.js';

export const AI_TOOLS = [
  ...INFERENCE_GATEWAYS_TOOLS,
  ...HUGGINGFACE_ECOSYSTEM_TOOLS,
  ...FINE_TUNING_OPTIMIZATION_TOOLS,
  ...CHAT_UIS_DEMOS_TOOLS,
  ...AGENTS_CODING_TOOLS,
  ...RAG_VECTORS_TOOLS,
  ...MULTIMODAL_VOICE_VISION_TOOLS,
  ...OBSERVABILITY_EVAL_TOOLS,
];

export { AI_SECTORS, AI_ALTERNATIVES_MATRIX, AI_CURATED_STACKS, getSectorBySlug };

export function getAllAiTools() {
  return AI_TOOLS;
}

export function getAiToolBySlug(slug) {
  return AI_TOOLS.find((t) => t.slug === slug) || null;
}

export function getAiToolsBySector(sectorSlug) {
  if (!sectorSlug || sectorSlug === 'all') return AI_TOOLS;
  return AI_TOOLS.filter((t) => t.sectorSlug === sectorSlug);
}

export function getPopulatedAiSectors() {
  return AI_SECTORS.filter(
    (sec) => sec.slug !== 'all' && AI_TOOLS.some((t) => t.sectorSlug === sec.slug),
  );
}

export function getAiDirectoryStats() {
  const totalTools = AI_TOOLS.length;
  const totalSectors = getPopulatedAiSectors().length;
  const huggingFaceCount = AI_TOOLS.filter((t) =>
    t.maintainer.toLowerCase().includes('hugging face') ||
    t.sectorSlug === 'huggingface-ecosystem' ||
    Boolean(t.huggingfaceUrl),
  ).length;
  const totalAlternatives = AI_ALTERNATIVES_MATRIX.length;
  const permissiveCount = AI_TOOLS.filter((t) => t.licenseType === 'Permissive').length;

  return {
    totalTools,
    totalSectors,
    huggingFaceCount,
    totalAlternatives,
    permissiveCount,
    lastUpdated: 'December 2026',
  };
}

export function searchAiTools({
  query = '',
  sector = 'all',
  license = 'all',
  huggingfaceOnly = false,
  sort = 'featured',
}) {
  let results = [...AI_TOOLS];

  if (sector && sector !== 'all') {
    results = results.filter((t) => t.sectorSlug === sector);
  }

  if (license && license !== 'all') {
    if (license === 'permissive') {
      results = results.filter((t) => t.licenseType === 'Permissive');
    } else if (license === 'copyleft') {
      results = results.filter((t) => t.licenseType === 'Copyleft');
    } else if (license === 'source-available') {
      results = results.filter((t) => t.licenseType === 'Source-Available');
    } else {
      results = results.filter((t) => t.license.toLowerCase().includes(license.toLowerCase()));
    }
  }

  if (huggingfaceOnly) {
    results = results.filter(
      (t) =>
        t.maintainer.toLowerCase().includes('hugging face') ||
        t.sectorSlug === 'huggingface-ecosystem',
    );
  }

  if (query && query.trim()) {
    const q = query.toLowerCase().trim();
    results = results.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.replaces.toLowerCase().includes(q) ||
        t.sector.toLowerCase().includes(q) ||
        t.maintainer.toLowerCase().includes(q) ||
        t.primaryLanguage.toLowerCase().includes(q) ||
        t.license.toLowerCase().includes(q) ||
        t.techStack.some((tech) => tech.toLowerCase().includes(q)) ||
        t.supportedFormats.some((fmt) => fmt.toLowerCase().includes(q)),
    );
  }

  if (sort === 'name') {
    results.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'year') {
    results.sort((a, b) => (b.releaseYear || 0) - (a.releaseYear || 0));
  }

  return results;
}
