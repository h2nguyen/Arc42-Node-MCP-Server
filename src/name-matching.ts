/**
 * Decides whether a section mentions a name from another section.
 *
 * One matching word is enough. When in doubt a name counts as mentioned,
 * because false warnings do more harm than a missed gap.
 */

import { normalizeTitle } from './content-analysis.js';
import type { LanguageCode } from './templates/locales/index.js';

/** Remarks in parentheses, also in the full-width ones of Chinese */
export const withoutRemark = (name: string) => name.replace(/\([^()]*\)|（[^（）]*）/g, ' ').replace(/\s+/g, ' ').trim();

/** "E-mail" and "Email" are the same. */
const searchable = (text: string) => normalizeTitle(text).replace(/\be ?mail/g, 'mail');

/** The words of a section, with a space before and after each. */
export function searchText(content: string): string {
  // "SapAdapter" and "CRMClient" mention SAP and CRM, but "GitHub" has to be found as one word as well.
  const split = content.replace(/(?<=[\p{Ll}\p{N}])(?=\p{Lu})|(?<=\p{Lu})(?=\p{Lu}\p{Ll})/gu, ' ');
  return ` ${searchable(content)} ${searchable(split)} `;
}

/** Whether the text from searchText contains one of the terms. Without terms there is nothing to look for. */
export function mentions(text: string, terms: readonly string[]): boolean {
  return terms.length === 0 || terms.some(term => text.includes(term));
}

export function goalTerms(goal: string, language: LanguageCode): string[] {
  return language === 'VI' ? vietnameseStems(searchable(goal)) : searchable(goal).split(' ').flatMap(stems);
}

/** Words that do not tell which partner is meant */
const GENERIC =
  /^(?:s[iy]stem|систем|servi[cdz]|server|сервис|сервіс|сервер|dienst|extern|estern|внешн|зовнішн|interfa|интерфе|інтерфе|api$)/;
const GENERIC_PAIRS = new Set(['系统', '服务', '外部', '接口', '平台', ' he thong ', ' dich vu ', ' ben ngoai ']);
const ARTICLE = /^(?:the|our|an|der|die|das|den|ein|el|los|las|la|les|le|il|lo|gli|un|una|uno|une|de|het|een|os|as|um|uma)$/;

export function partnerTerms(partner: string, language: LanguageCode): string[] {
  const significant = language === 'VI'
    ? vietnameseStems(searchable(partner))
    : searchable(partner).split(' ').filter(word => !GENERIC.test(word)).flatMap(stems);
  // Short words are usually articles or prepositions, but not in "SAP", "Git server", or "La Banque de Box".
  const isName = (word: string, index: number) =>
    /^(?=.*\p{L})[\p{Lu}\p{N}]+$/u.test(word) || (language !== 'VI' && (index === 0 || /^\p{Lu}/u.test(word)));
  const short = partner.split(/[^\p{L}\p{N}]+/u).filter(Boolean)
    .filter((word, index) => word.length >= 2 && word.length < 4 && !/\p{Script=Han}/u.test(word) && isName(word, index))
    .map(word => normalizeTitle(`x ${word}`).slice(2))
    .filter(word => !GENERIC.test(word) && !ARTICLE.test(word) && /\p{L}/u.test(word))
    .map(word => ` ${word} `);
  const terms = [...significant.filter(term => !GENERIC_PAIRS.has(term)), ...short];
  return terms.length > 0 ? terms : [` ${searchable(withoutRemark(partner))} `];
}

/** The endings of "scalability", "Testbarkeit", "schaalbaarheid", "testovatelnost", "тестируемость", and "тестованість" */
const ABILITY = /^(.*?)(?:[ai]b(?:ility|ilidade?|ilite|ilita)|barkeit|baarheid|(?:ov)?atelnost|itelnost|ируемость|ованість)$/;
/** Endings of short nouns: "banks", "Banken", "banco", "почта", and "safety", which belongs to "safe" */
const ENDING = /^(.{4,}?)(?:en|er|es|ty|[aenosyаеиуыья])$/;

/** Stems, so that "Secure" matches "Security" and "Sicherheit" "Sicherheitsszenarien". */
function stems(word: string): string[] {
  // Chinese has no spaces: "安全性" has to match "安全".
  if (/\p{Script=Han}/u.test(word)) return hanPairs(word);
  if (word.length < 4) return /[^\p{Script=Latin}\p{Script=Cyrillic}]/u.test(word) ? [word] : [];
  // "Internationalization" has more in common with "Interface" than most words.
  if (/^(?:inter|интер|інтер)/.test(word)) return [word.slice(0, 8)];

  const root = ABILITY.exec(word)?.[1];
  if (root === undefined) return [((word.length < 7 && ENDING.exec(word)?.[1]) || word).slice(0, 5)];
  // Dutch: "schaalbaar", but "schalen"
  return [...new Set([root, root.replace(/([aeou])\1/, '$1')])].flatMap(form => {
    if (form.length > 4) return [form.slice(0, 5)];
    // Only at the start of a word, because "support" has nothing to do with "portability".
    const start = ` ${form.length < 4 ? word.slice(0, 4) : form}`;
    return form === 'test' ? [start, 'tests'] : [start];
  });
}

function hanPairs(word: string): string[] {
  const characters = [...word];
  return characters.length < 3 ? [word] : characters.slice(1).map((character, index) => characters[index] + character);
}

/** A Vietnamese syllable without tone marks. Anything else, such as "latency", is a foreign word. */
const VIETNAMESE_SYLLABLE = /^(?:ngh?|gh|gi|kh|nh|ph|qu|th|tr|ch|[bcdđghklmnprstvx])?[aeiouy]{1,3}(?:ch|ng|nh|[cmnpt])?$/;

/**
 * Vietnamese puts a space between syllables, not words, and "tính", "độ", or "khả năng" starts most quality goals.
 * So two neighboring syllables of the rest have to match, or a foreign word. The spaces mark the word boundaries.
 */
function vietnameseStems(name: string): string[] {
  const syllables = name.replace(/^(?:tinh|đo|kha nang) (?=\S+ )/, '').split(' ');
  const pairs = syllables.slice(1).map((syllable, index) => `${syllables[index]} ${syllable}`);
  const foreign = syllables.filter(word => /^[a-z]{2,}$/.test(word) && !VIETNAMESE_SYLLABLE.test(word));
  return [
    // "sử dụng" is also the everyday verb "to use", so usability needs "dễ sử".
    ...(pairs.length > 0 ? pairs.filter(pair => pair !== 'su dung') : syllables.filter(Boolean)).map(term => ` ${term} `),
    ...foreign.map(word => word.length < 5 ? ` ${word} ` : ` ${word.slice(0, 5)}`)
  ];
}
