/**
 * Compares sections with each other: quality goals (1) with the solution
 * strategy (4) and the quality requirements (10), and external partners (3)
 * with the building block view (5).
 *
 * It only looks for names (see name-matching.ts). When in doubt it finds
 * nothing, because an agent that gets false warnings learns to ignore the
 * true ones. What needs judgment becomes a question for the agent.
 */

import { hasOwnContent, headingsOf, normalizeTitle, proseLines, type ContentAnalysis, type Finding } from './content-analysis.js';
import { goalTerms, mentions, partnerTerms, searchText, withoutRemark } from './name-matching.js';
import { getPartTitles } from './section-reference.js';
import { plainCell, tablesOf, type Table } from './tables.js';
import type { OutputFormatCode } from './templates/formats/index.js';
import { templateProvider, type LanguageCode } from './templates/locales/index.js';
import { PERSON_WORDS, type PersonWords } from './templates/person-words.js';
import type { Arc42Section } from './types.js';

export interface LoadedSection {
  section: Arc42Section;
  path: string;
  format: OutputFormatCode;
  content: string;
  analysis: ContentAnalysis;
}

export type LoadedSections = ReadonlyMap<Arc42Section, LoadedSection>;

export interface Contradiction {
  rule: string;
  /** Where the name is missing */
  section: Arc42Section;
  /** Where the name comes from */
  comparedWith: Arc42Section;
  message: string;
}

export interface ReviewQuestion {
  sections: Arc42Section[];
  question: string;
}

export interface Comparison {
  contradictions: Contradiction[];
  /** What a section without content should cover, according to another one */
  expected: Partial<Record<Arc42Section, string>>;
  questions: ReviewQuestion[];
}

const GOALS = '01_introduction_and_goals';
const CONTEXT = '03_context_and_scope';
const STRATEGY = '04_solution_strategy';
const BUILDING_BLOCKS = '05_building_block_view';
const REQUIREMENTS = '10_quality_requirements';

const MAX_NAME = 60;
const MAX_NAMES = 6;

/** The lines below the heading with one of these titles, up to the next heading of the same level. */
function linesOfPart(content: string, format: OutputFormatCode, titles: readonly string[]): Finding[] {
  const headings = headingsOf(content, format);
  const accepted = titles.map(normalizeTitle);
  const start = headings.findIndex(({ text }) => accepted.some(title => normalizeTitle(text).includes(title)));
  if (start < 0) return [];
  const end = headings.slice(start + 1).find(heading => heading.level <= headings[start].level)?.line ?? Infinity;
  return proseLines(content, format).filter(({ line }) => line > headings[start].line && line < end);
}

/** The column titles of our own template, in the workspace language and in English. */
async function templateHeaders(section: Arc42Section, part: number, language: LanguageCode): Promise<string[][]> {
  const titles = (await getPartTitles(section, language))[part];
  return [...new Set<LanguageCode>([language, 'EN'])].flatMap(code =>
    tablesOf(linesOfPart(templateProvider.getTemplateForFormat(section, code, 'asciidoc'), 'asciidoc', titles), 'asciidoc')
      .slice(0, 1)
      .map(({ header }) => header)
  );
}

/** Not a name, but "there is none" or "not known yet" */
const NOTHING =
  /^(?:none|nothing|n a|na|tbd|todo|keine?r?|entfaellt|ningun[oa]?|aucune?|nessun[oa]?|geen|nenhuma?|zadn[ya]|нет|немає|无|没有|khong co)$/;

const isName = (text: string) => /[\p{L}\p{N}]/u.test(text) && !text.startsWith('[') && !NOTHING.test(normalizeTitle(text));

const RANK = /^(?:#?\d+(?:\.|st|nd|rd|th)?|[a-z]{1,4}-?\d+|(?:very |sehr )?(?:high|medium|low|hoch|mittel|niedrig)|cao|trung bình|thấp|[^\p{L}\p{N}]*)$/iu;

/** Titles of columns that number, order, or group the rows; "#" is empty after normalizing */
const NO_NAMES = /^(?:|id|nr|no|number|nummer|ref|code|rank|rang|prio.*|importance|wichtigkeit|direction|richtung|type|typ|category|kategorie)$/;

/** The column with one of these titles, also if only a part of it is used, such as "Goal" for "Quality Goal". */
function titledColumn({ header }: Table, titles: readonly string[]): number {
  const columns = header.map(normalizeTitle);
  const wanted = titles.map(normalizeTitle).filter(Boolean);
  const exact = columns.findIndex(column => wanted.includes(column));
  if (exact >= 0) return exact;
  return columns.findIndex(column =>
    column.length >= 3 && !NO_NAMES.test(column) && wanted.some(title => title.includes(column) || column.includes(title)));
}

/** The column with the names: by its title, otherwise the first one that does not number or order the rows. */
function nameColumn(table: Table, titles: readonly string[]): number {
  const titled = titledColumn(table, titles);
  if (titled >= 0) return titled;
  const numbers = (index: number) => {
    const cells = table.rows.map(row => row[index]).filter(Boolean);
    // "K1" and "K2" are numbers, "S3" and "DB2" names.
    return cells.every(cell => RANK.test(cell)) && new Set(cells.map(cell => cell.replace(/\d+/, ''))).size === 1 &&
      (cells.length > 1 || /^\d/.test(cells[0]));
  };
  return Math.max(table.header.findIndex((title, index) => !NO_NAMES.test(normalizeTitle(title)) && !numbers(index)), 0);
}

function unique(names: string[]): string[] {
  const keys = names.map(normalizeTitle);
  return names.filter((_, index) => keys.indexOf(keys[index]) === index);
}

/** The names at the start of the list items. Points below an item explain it. */
function listedNames(lines: readonly Finding[], content: string): string[] {
  const raw = content.split(/\r?\n/);
  const items = lines.filter(({ text }) => /^(?:[-*.]|\d+\.)\s/.test(text));
  const indentOf = ({ line }: Finding) => /^\s*/.exec(raw[line - 1])![0].length;
  return items
    .filter(item => indentOf(item) <= indentOf(items[0]))
    .map(({ text }) => text.replace(/^\S+\s+/, '').replace(/^\**[a-z]{1,4}-?\d+\**\s*[:.–—-]\**\s*/i, ''))
    .map(text => /^(?:\*{1,2}([^*]+)\*{1,2}|(.+?)(?:[:–—]|\s-\s|$))/.exec(text))
    .map(match => plainCell(match?.[1] ?? match?.[2] ?? '').replace(/:$/, ''))
    .filter(isName);
}

/** "1. Performance" or "QG-1: Performance", but not the section number in "1.2.1 Overview" */
const NUMBERED_HEADING = /^(?:\d+[.)]\s+|[\p{L} ]{1,12}[- ]?\d+\s*[:.–—-]\s+)(?=\p{L})/u;

/** The names in the quality goals table (or list) of section 1. */
export function extractQualityGoals(
  content: string,
  format: OutputFormatCode,
  titles: string[],
  headers: string[][] = []
): string[] {
  const lines = linesOfPart(content, format, titles);
  const titled = headers.map(header => header[1] ?? '');

  // Below a heading of its own may be anything: details of one goal, or what is not a goal.
  const headings = headingsOf(content, format).filter(heading => lines.some(({ line }) => line === heading.line));
  const top = lines.filter(({ line }) => line < (headings[0]?.line ?? Infinity));
  const topTables = tablesOf(top, format);
  const tables = topTables.length > 0 ? topTables : tablesOf(lines, format).filter(table => titledColumn(table, titled) >= 0);
  if (tables.length > 0) {
    return unique(tables.flatMap(table => table.rows.map(row => row[nameColumn(table, titled)])).filter(isName));
  }
  const listed = listedNames(top, content);
  if (listed.length > 0) return unique(listed);
  const numbered = headings.filter(({ text }) => NUMBERED_HEADING.test(text));
  return numbered.length > 1 ? unique(numbered.map(({ text }) => plainCell(text.replace(NUMBERED_HEADING, '')))) : [];
}

/**
 * The external systems in the context table of section 3. People are left
 * out: they use the system, but no building block has to stand for them.
 */
export async function extractPartners(
  context: Pick<LoadedSection, 'content' | 'format'>,
  goals: Pick<LoadedSection, 'content' | 'format'> | undefined,
  language: LanguageCode
): Promise<string[]> {
  const [business, technical] = await getPartTitles(CONTEXT, language);
  const tablesIn = (titles: string[]) =>
    tablesOf(linesOfPart(context.content, context.format, titles), context.format).filter(({ header }) => header.length > 1);
  const titles = [...await templateHeaders(CONTEXT, 0, language), ...await templateHeaders(CONTEXT, 1, language)].map(([title]) => title);
  const isTitled = (table: Table) => titledColumn(table, titles) >= 0;
  // The business context lists all partners. Tables of the technical context
  // often list ports, tools, or protocols, so there the column title decides.
  const table = tablesIn(business).find(isTitled) ?? tablesIn(business)[0] ?? tablesIn(technical).find(isTitled);
  if (!table) return [];

  const people = new Set([
    ...actorsOf(context.content),
    ...(goals ? stakeholdersIn(goals, (await getPartTitles(GOALS, language))[2]) : [])
  ].flatMap(name => [name, ...alternatives(name)]).map(keyOf).filter(Boolean));
  const isPerson = (name: string) =>
    people.has(keyOf(name)) || PERSON_ICON.test(name) || [language, 'EN' as const].some(code => namesPerson(name, PERSON_WORDS[code]));

  const partners = new Map<string, string>();
  const column = nameColumn(table, titles);
  // An empty cell belongs to the partner above.
  for (const name of table.rows.map(row => row[column]).filter(isName)) {
    if (isPerson(name) || alternatives(name).every(isPerson)) continue;
    if (!partners.has(keyOf(name))) partners.set(keyOf(name), name);
  }
  return [...partners.values()];
}

/** The role may be in the first or the second column, next to a number or a name. */
function stakeholdersIn({ content, format }: Pick<LoadedSection, 'content' | 'format'>, titles: string[]): string[] {
  const lines = linesOfPart(content, format, titles);
  return [
    ...tablesOf(lines, format).flatMap(({ rows }) => rows.flatMap(row => row.filter(cell => !RANK.test(cell)).slice(0, 2))),
    ...listedNames(lines, content)
  ];
}

const PERSON_ICON = /👤|👥|🧑|👩|👨|fa-users?\b/u;

/** The people in a PlantUML, Mermaid, C4, or Structurizr diagram. */
function actorsOf(content: string): string[] {
  const patterns = [
    /^[ \t]*actor\/?[ \t]+(?:[\w.]+[ \t]+as[ \t]+)?(?:"([^"\n]+)"|:([^:\n]+):|([^\s"#<]+))/gm,
    // PlantUML writes "actor Name as alias", Mermaid "actor alias as Name".
    /^[ \t]*actor\/?[ \t]+([^\s":]+)[ \t]+as[ \t]/gm,
    /^[ \t]*actor[ \t]+[^\s":]+[ \t]+as[ \t]+([^"\n]+)$/gm,
    /\bPerson(?:_Ext)?\(\s*\w+\s*,\s*"([^"\n]+)"/g,
    /\bperson[ \t]+"([^"\n]+)"/gi,
    // Mermaid flowcharts have no actors, but people are often drawn round: user([User]) or user((User)).
    /[\w-]\([[(]"?([^"[\]()\n]+)"?[\])]\)/g,
    /(?:👤|👥|🧑|👩|👨|fa:fa-users?)[^\p{L}\n]{0,9}(\p{L}[^"\])}|<\n]*)/gu
  ];
  return patterns.flatMap(pattern => [...content.matchAll(pattern)])
    .map(([, ...names]) => names.find(Boolean)!.replace(/\\n|<br\s*\/?>/g, ' '));
}

/** "Editor / Author" and "Users, admins" name several. */
function alternatives(name: string): string[] {
  return withoutRemark(joinGender(name)).split(/\s*[/,&]\s*/).filter(isName);
}

/** German: "Nutzer:in" is one word */
const joinGender = (name: string) => name.replace(/(?<=\p{L})[:_/*]-?(in|innen)(?!\p{L})/giu, '$1');

/** The same for "Customers (B2C)" and "Customer" */
function keyOf(name: string): string {
  return normalizeTitle(withoutRemark(joinGender(name))).split(' ')
    .map(word => (word.length >= 4 ? word.replace(/s$/, '') : word).slice(0, 5))
    .filter(Boolean).sort().join(' ');
}

function namesPerson(name: string, { position, compound, words, alone = [], prepositions = [], pattern }: PersonWords): boolean {
  if (pattern?.test(name.normalize('NFC'))) return true;
  const remarks = [...name.matchAll(/[(（]([^()（）]*)[)）]/g)].map(([, remark]) => normalizeTitle(remark));
  // "Users of the portal" are users: what follows the preposition only describes them.
  const text = ` ${normalizeTitle(withoutRemark(joinGender(name)))} `
    .replace(new RegExp(` (?:${prepositions.join('|') || '(?!)'}) .*$`), ' ');
  if (alone.includes(text.trim())) return true;
  return words.map(normalizeTitle).some(word => {
    if (remarks.includes(word)) return true;
    // Not for short words: "Steam" ends with "team".
    if (compound && (word.length > 4 || /\p{Script=Han}/u.test(word)) && text.endsWith(`${word} `)) return true;
    const phrase = ` ${word} `;
    if (position === 'any') return text.includes(phrase);
    return (position !== 'last' && text.startsWith(phrase)) || (position !== 'first' && text.endsWith(phrase));
  });
}

/** A diagram in a file of its own, such as image::level1.svg[] or ![Level 1](level1.svg) */
const DIAGRAM_FILE = /^[ \t]*(?:\w+::[^\s[]+\[|!\[[^\]\n]*\]\()/m;

const short = (name: string) => name.length > MAX_NAME ? `${name.slice(0, MAX_NAME - 1).trimEnd()}…` : name;

function list(names: string[]): string {
  const shown = names.slice(0, MAX_NAMES).map(short).join(', ');
  return names.length > MAX_NAMES ? `${shown}, and ${names.length - MAX_NAMES} more` : shown;
}

export async function compareSections(loaded: LoadedSections, language: LanguageCode): Promise<Comparison> {
  const written = (section: Arc42Section) => {
    const item = loaded.get(section);
    return item && hasOwnContent(item.analysis.state) ? item : undefined;
  };
  const goalsSection = written(GOALS);
  const context = written(CONTEXT);
  const goals = goalsSection
    ? extractQualityGoals(
        goalsSection.content, goalsSection.format,
        (await getPartTitles(GOALS, language))[1], await templateHeaders(GOALS, 1, language)
      )
    : [];
  const partners = context ? await extractPartners(context, goalsSection, language) : [];

  const contradictions: Contradiction[] = [];
  const expected: Comparison['expected'] = {};
  const compare = (
    names: string[], comparedWith: Arc42Section, section: Arc42Section,
    termsOf: (name: string, language: LanguageCode) => string[], rule: string, message: (name: string) => string, expectation: string
  ) => {
    if (names.length === 0) return;
    const target = written(section);
    if (!target) {
      expected[section] = `${expectation}: ${list(names)}`;
      return;
    }
    // The missing names may be in the included files, and those of the partners in a picture.
    if (/^include::/m.test(target.content) || (section === BUILDING_BLOCKS && DIAGRAM_FILE.test(target.content))) return;
    const text = searchText(target.content);
    for (const name of names) {
      if (!mentions(text, termsOf(name, language))) {
        contradictions.push({ rule, section, comparedWith, message: message(short(name)) });
      }
    }
  };
  compare(goals, GOALS, STRATEGY, goalTerms, 'goal-without-approach',
    name => `Quality goal "${name}" from section 1 is not mentioned here. Name the approach that helps to reach it`,
    'Name an approach for each quality goal from section 1');
  compare(goals, GOALS, REQUIREMENTS, goalTerms, 'goal-without-requirement',
    name => `Quality goal "${name}" from section 1 is not mentioned here. Add a requirement or a measurable scenario for it`,
    'Write a scenario for each quality goal from section 1');
  compare(partners, CONTEXT, BUILDING_BLOCKS, partnerTerms, 'partner-without-building-block',
    name => `External partner "${name}" from section 3 is not mentioned here. Show which building block communicates with it, with the same name`,
    'Show which building blocks communicate with the external partners from section 3');

  return { contradictions, expected, questions: questionsFor(section => written(section) !== undefined, goals, partners) };
}

/** What only somebody who knows the code can answer. "Yes" is the good answer. */
function questionsFor(isWritten: (section: Arc42Section) => boolean, goals: string[], partners: string[]): ReviewQuestion[] {
  const named = (names: string[]) => names.length > 0 ? ` (${list(names)})` : '';
  const questions: ReviewQuestion[] = [
    {
      sections: [GOALS, STRATEGY],
      question: `Does the code really contain an approach for each quality goal${named(goals)}, and does section 4 describe it?`
    },
    {
      sections: [CONTEXT],
      question: 'Does section 3 show every external system that the code calls, or that calls it?'
    },
    {
      sections: [CONTEXT, BUILDING_BLOCKS],
      question: `Does the building block that section 5 connects to each external partner${named(partners)} contain the code for it?`
    },
    {
      sections: [BUILDING_BLOCKS],
      question: 'Does every top-level folder or package of the source code belong to a building block, and does each building block still exist?'
    },
    {
      sections: [BUILDING_BLOCKS, '06_runtime_view'],
      question: 'Are the participants of the scenarios building blocks from section 5 or partners from section 3, and does the code take the same steps?'
    },
    {
      sections: [BUILDING_BLOCKS, '07_deployment_view'],
      question: 'Do the deployment files run the building blocks on the nodes that section 7 shows?'
    },
    {
      sections: [STRATEGY, '09_architecture_decisions'],
      question: 'Does the code still follow the accepted decisions, and does section 4 agree with them?'
    },
    {
      sections: ['09_architecture_decisions', '11_technical_risks'],
      question: 'Are the negative consequences of the decisions that still matter listed as risks or technical debt?'
    }
  ];
  return questions.filter(({ sections }) => sections.every(isWritten));
}
