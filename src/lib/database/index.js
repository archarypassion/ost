import { SECTORS, getSectorBySlug } from './sectors.js';
import { TOOLS_REGISTRY, getAllRegisteredTools, getToolBySlug as getRegistryToolBySlug } from './registry.js';
import { ALTERNATIVES_MATRIX } from './alternatives-matrix.js';
import { CURATED_STACKS } from './curated-stacks.js';

export { SECTORS, TOOLS_REGISTRY, ALTERNATIVES_MATRIX, CURATED_STACKS, getSectorBySlug };

export function getAllTools() {
  return TOOLS_REGISTRY;
}

export function getToolBySlug(slug) {
  return getRegistryToolBySlug(slug);
}

export function getToolsBySector(sectorSlug) {
  if (!sectorSlug || sectorSlug === 'all') return TOOLS_REGISTRY;
  return TOOLS_REGISTRY.filter((t) => t.sectorSlug === sectorSlug);
}

export function getPopulatedSectors() {
  return SECTORS.filter((s) => s.slug !== 'all' && TOOLS_REGISTRY.some((t) => t.sectorSlug === s.slug));
}

export function getDatabaseStats() {
  const totalTools = TOOLS_REGISTRY.length;
  const totalStarsNumeric = TOOLS_REGISTRY.reduce((acc, t) => acc + (t.githubStarsNumeric || 0), 0);
  const totalSectors = getPopulatedSectors().length;
  const totalAlternatives = ALTERNATIVES_MATRIX.length;

  let formattedStars = '';
  if (totalStarsNumeric >= 1000000) {
    formattedStars = `${(totalStarsNumeric / 1000000).toFixed(1)}M+`;
  } else if (totalStarsNumeric >= 1000) {
    formattedStars = `${(totalStarsNumeric / 1000).toFixed(0)}k+`;
  } else {
    formattedStars = `${totalStarsNumeric}`;
  }

  return {
    totalTools,
    totalStarsNumeric,
    formattedStars,
    totalSectors,
    totalAlternatives,
    licensePurity: '100% FOSS',
    lastUpdated: 'December 2026',
  };
}

export function searchDatabase({ query = '', sector = 'all', license = 'all', sort = 'stars' }) {
  let results = [...TOOLS_REGISTRY];

  if (sector && sector !== 'all') {
    results = results.filter((t) => t.sectorSlug === sector);
  }

  if (license && license !== 'all') {
    if (license === 'permissive') {
      results = results.filter((t) => t.licenseType === 'Permissive');
    } else if (license === 'copyleft') {
      results = results.filter((t) => t.licenseType === 'Copyleft');
    } else {
      results = results.filter((t) => t.license.toLowerCase().includes(license.toLowerCase()));
    }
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
        t.language.toLowerCase().includes(q) ||
        t.techStack.some((tech) => tech.toLowerCase().includes(q)) ||
        t.license.toLowerCase().includes(q),
    );
  }

  if (sort === 'stars') {
    results.sort((a, b) => (b.githubStarsNumeric || 0) - (a.githubStarsNumeric || 0));
  } else if (sort === 'name') {
    results.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'year') {
    results.sort((a, b) => (b.releaseYear || 0) - (a.releaseYear || 0));
  }

  return results;
}
