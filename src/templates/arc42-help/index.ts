/**
 * Official arc42 help texts per language and section.
 *
 * The language files are generated; see scripts/generate-arc42-help.ts. They
 * are loaded on demand, because a server usually needs one language only.
 */

import type { Arc42Section } from '../../types.js';
import type { LanguageCode } from '../locales/language-strategy.js';
import { TEMPLATE_VERSIONS } from './version.js';

/** The first entry is the section itself, the others are its parts. */
export type SectionHelp = Record<Arc42Section, ReadonlyArray<{ title: string; help: string }>>;

const LOADERS: Record<LanguageCode, () => Promise<{ help: SectionHelp }>> = {
  EN: () => import('./en.js'),
  DE: () => import('./de.js'),
  CZ: () => import('./cz.js'),
  ES: () => import('./es.js'),
  FR: () => import('./fr.js'),
  IT: () => import('./it.js'),
  NL: () => import('./nl.js'),
  PT: () => import('./pt.js'),
  RU: () => import('./ru.js'),
  UKR: () => import('./ukr.js'),
  ZH: () => import('./zh.js'),
  VI: () => import('./vi.js')
};

export async function getSectionHelp(section: Arc42Section, language: LanguageCode) {
  return (await LOADERS[language]()).help[section];
}

/** The help texts of a section as one Markdown text. */
export async function getSectionGuidance(section: Arc42Section, language: LanguageCode): Promise<string> {
  const [intro, ...parts] = await getSectionHelp(section, language);
  return [
    intro.help,
    ...parts.filter(part => part.help).map(part => `## ${part.title}\n\n${part.help}`)
  ].join('\n\n');
}

export function getGuidanceSource(language: LanguageCode): string {
  return `arc42 template ${TEMPLATE_VERSIONS[language].version}, https://arc42.org, CC BY-SA 4.0`;
}
