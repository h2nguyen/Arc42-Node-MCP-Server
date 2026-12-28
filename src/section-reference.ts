/**
 * What arc42 and our templates say about a section, for comparing content
 * with it.
 */

import { analyze, headingsOf, type ContentAnalysis, type SectionReference } from './content-analysis.js';
import { getSectionHelp } from './templates/arc42-help/index.js';
import { SUPPORTED_OUTPUT_FORMAT_CODES, type OutputFormatCode } from './templates/formats/index.js';
import { templateProvider, type LanguageCode } from './templates/locales/index.js';
import { getPreviousTemplates, PREVIOUS_PART_TITLES } from './templates/previous-templates/index.js';
import type { Arc42Section } from './types.js';

/**
 * Sections whose parts arc42 names explicitly. In section 10 one of the two
 * parts is enough: precise overviews make scenarios optional and vice versa.
 */
const EXPECTED_PARTS: Partial<Record<Arc42Section, 'all' | 'any'>> = {
  '01_introduction_and_goals': 'all',
  '03_context_and_scope': 'all',
  '10_quality_requirements': 'any'
};

const cache = new Map<string, Promise<SectionReference>>();

export function getSectionReference(section: Arc42Section, language: LanguageCode): Promise<SectionReference> {
  const key = `${section}/${language}`;
  let reference = cache.get(key);
  if (!reference) {
    reference = buildReference(section, language);
    cache.set(key, reference);
  }
  return reference;
}

/** Accepted titles per part, in the workspace language and in English. */
export async function getPartTitles(section: Arc42Section, language: LanguageCode): Promise<string[][]> {
  const titles: string[][] = [];
  for (const code of new Set<LanguageCode>([language, 'EN'])) {
    const official = (await getSectionHelp(section, code)).slice(1).map(part => part.title);
    official.forEach((title, index) => (titles[index] ??= []).push(title));
    for (const format of SUPPORTED_OUTPUT_FORMAT_CODES) {
      const own = headingsOf(templateProvider.getTemplateForFormat(section, code, format), format)
        .filter(heading => heading.level === 2);
      own.slice(0, official.length).forEach((heading, index) => titles[index].push(heading.text));
    }
    PREVIOUS_PART_TITLES[section]?.[code]?.forEach((previous, index) => titles[index].push(...previous));
  }
  return titles.map(accepted => [...new Set(accepted)]);
}

async function buildReference(section: Arc42Section, language: LanguageCode): Promise<SectionReference> {
  const templates: Array<SectionReference['templates'][number]> = [];
  for (const code of new Set<LanguageCode>([language, 'EN'])) {
    for (const format of SUPPORTED_OUTPUT_FORMAT_CODES) {
      const current = templateProvider.getTemplateForFormat(section, code, format);
      const previous = await getPreviousTemplates(section, code, format);
      templates.push(...[current, ...previous].map(content => ({ content, format })));
    }
  }
  const expected = EXPECTED_PARTS[section];
  if (!expected) return { templates, parts: [] };
  const titles = await getPartTitles(section, language);
  return { templates, parts: expected === 'all' ? titles : [titles.flat()] };
}

export async function analyzeSection(
  content: string,
  section: Arc42Section,
  format: OutputFormatCode,
  language: LanguageCode
): Promise<ContentAnalysis> {
  return analyze(content, format, await getSectionReference(section, language));
}
