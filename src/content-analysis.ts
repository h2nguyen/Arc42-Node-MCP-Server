/**
 * Structural analysis of section content.
 *
 * It tells an untouched template from written documentation. It cannot judge
 * whether the content is right or good, and the tools must not claim so.
 */

import type { OutputFormatCode } from './templates/formats/index.js';

export type SectionState = 'missing' | 'empty' | 'template' | 'in-progress' | 'written';

/** Whether there is something to compare. An open point does not make the other statements wrong. */
export function hasOwnContent(state: SectionState): boolean {
  return state === 'written' || state === 'in-progress';
}

export interface Heading {
  line: number;
  level: number;
  text: string;
}

export interface Finding {
  line: number;
  text: string;
}

/** What a section is compared with: our templates and the official part titles. */
export interface SectionReference {
  templates: ReadonlyArray<{ content: string; format: OutputFormatCode }>;
  /** Accepted titles for every part arc42 expects in this section */
  parts: string[][];
}

export interface ContentAnalysis {
  state: Exclude<SectionState, 'missing'>;
  headings: Heading[];
  placeholders: Finding[];
  /** First accepted title of every expected part without a heading */
  missingParts: string[];
  /** Table rows with sample values that were taken over from a template */
  examples: Finding[];
  /** Every line comes from a template, so replacing the content loses nothing */
  untouched: boolean;
}

interface Line {
  number: number;
  text: string;
  kind: 'text' | 'heading' | 'comment' | 'code' | 'markup' | 'blank';
  /** Code inside a block that names a language, such as a diagram */
  typed?: boolean;
}

const OPEN_MARKERS = /\b(?:TODO|TBD|FIXME)\b|_<[^>]+>_/g;
/** AsciiDoc block attributes such as [options="header"] or [plantuml, name, svg] */
const BLOCK_ATTRIBUTES =
  /^\[(?:\[.*\]|[.#%].*|[^\]]*=.*|(?:source|listing|literal|plantuml|mermaid|graphviz|ditaa|quote|verse|abstract|example|sidebar|horizontal|qanda|discrete|appendix|glossary|bibliography|stem|NOTE|TIP|IMPORTANT|WARNING|CAUTION)\b[^\]]*)\]$/;
const TABLE_RULE = /^(?=.*---)[\s:|-]+$|^\|={3,}$/;

function classify(content: string, format: OutputFormatCode): Line[] {
  // "----" delimits a block in AsciiDoc but underlines a heading in Markdown.
  const blockDelimiter = format === 'asciidoc' ? /^(-{4,}|\.{4,}|\/{4,}|`{3,})\s*(\S*)$/ : /^(`{3,}|~{3,})\s*(\S*)/;
  let fence: string | undefined;
  let typed = false;
  let inComment = false;
  let blockStyle = '';

  return content.split(/\r?\n/).map((raw, index): Line => {
    let text = raw.trim();
    const line = (kind: Line['kind']): Line => ({ number: index + 1, text, kind, ...(kind === 'code' && { typed }) });

    // Text may follow a comment on the same line.
    while (inComment || (!fence && text.startsWith('<!--'))) {
      const end = text.indexOf('-->');
      inComment = end < 0;
      if (inComment || end + 3 === text.length) return line('comment');
      text = text.slice(end + 3).trim();
    }
    if (fence) {
      if (text !== fence) return line(fence.startsWith('/') ? 'comment' : 'code');
      fence = undefined;
      return line('markup');
    }
    if (text === '') return line('blank');

    const opening = blockDelimiter.exec(text);
    if (opening) {
      fence = opening[1];
      typed = Boolean(opening[2]) || /^\[(?:source,|plantuml|mermaid|graphviz|ditaa)/.test(blockStyle);
      return line('markup');
    }
    blockStyle = '';
    if (format === 'asciidoc' && /^\/\/(?!\/)/.test(text)) return line('comment');
    if (/^(?:#{1,6}|={1,6})\s+\S/.test(text)) return line('heading');
    if (BLOCK_ATTRIBUTES.test(text)) {
      blockStyle = text;
      return line('markup');
    }
    if (TABLE_RULE.test(text) || /^(?:'{3,}|\*{3,})$/.test(text)) return line('markup');
    return line('text');
  });
}

/** Ignore case and accents: templates before 3.0 had none in some languages. */
function fold(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

/** Table rows differ between the formats only in spaces and the closing bar. */
function foldRow(text: string): string {
  return fold(text).replace(/\s*\|\s*/g, '|').replace(/\|$/, '');
}

/** Compare titles independent of case, numbering, accents, and punctuation. */
export function normalizeTitle(text: string): string {
  return fold(text)
    .replace(/^[\s\d.]+/, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export function headingsOf(content: string, format: OutputFormatCode): Heading[] {
  return classify(content, format)
    .filter(line => line.kind === 'heading')
    .map(line => {
      const [marks, ...words] = line.text.split(/\s+/);
      return { line: line.number, level: marks.length, text: words.join(' ') };
    });
}

/** Lines outside comments and code blocks, for rules that look at prose. */
export function proseLines(content: string, format: OutputFormatCode): Finding[] {
  return classify(content, format)
    .filter(line => line.kind === 'text' || line.kind === 'heading' || line.kind === 'markup')
    .map(({ number, text }) => ({ line: number, text }));
}

function bracketed(text: string): string[] {
  return [...text.matchAll(/\[([^[\]]{2,})\](?![([:])/g)].map(match => match[1]);
}

export function analyze(
  content: string,
  format: OutputFormatCode,
  reference: SectionReference
): ContentAnalysis {
  const lines = classify(content, format);
  const headings = headingsOf(content, format);
  const templateLines = new Set<string>();
  const templatePlaceholders = new Set<string>();
  const templateRows = new Set<string>();
  const verbatim = new Set<string>();
  for (const template of reference.templates) {
    trimmedLines(template.content).forEach(line => verbatim.add(line));
    let inTable = false;
    for (const line of classify(template.content, template.format)) {
      if (line.kind === 'markup') continue;
      const isRow = line.kind === 'text' && line.text.startsWith('|');
      // The first row is the header, and rows with brackets are placeholders.
      if (isRow && inTable && !line.text.includes('[')) templateRows.add(foldRow(line.text));
      inTable = isRow;
      if (line.kind === 'blank') continue;
      templateLines.add(fold(line.text));
      if (!line.typed) bracketed(line.text).forEach(text => templatePlaceholders.add(fold(text)));
    }
  }

  const placeholders = lines
    .filter(line => (line.kind === 'text' || line.kind === 'heading' || line.kind === 'code') && !line.typed)
    .flatMap(line => [
      ...bracketed(line.text).filter(text => templatePlaceholders.has(fold(text))).map(text => `[${text}]`),
      ...(line.kind === 'code' ? [] : line.text.match(OPEN_MARKERS) ?? [])
    ].map(text => ({ line: line.number, text })));

  const titles = headings.map(heading => normalizeTitle(heading.text));
  const missingParts = reference.parts
    .filter(accepted => !accepted.some(title => titles.some(own => own.includes(normalizeTitle(title)))))
    .map(accepted => accepted[0]);

  const body = lines.filter(line => line.kind === 'text' || line.kind === 'code');
  const own = body.filter(line => !templateLines.has(fold(line.text)));
  let state: ContentAnalysis['state'] = 'written';
  if (body.length === 0) state = 'empty';
  else if (own.length === 0) state = 'template';
  else if (placeholders.length > 0 || missingParts.length > 0 || own.length / body.length < 0.3) state = 'in-progress';

  const examples = lines
    .filter(line => line.kind === 'text' && templateRows.has(foldRow(line.text)))
    .map(({ number, text }) => ({ line: number, text }));

  const untouched = trimmedLines(content).every(line => verbatim.has(line));
  return { state, headings, placeholders, missingParts, examples, untouched };
}

function trimmedLines(content: string): string[] {
  return content.split('\n').map(line => line.trim()).filter(line => line !== '');
}

/** Constructs of the other format that this format would show as plain text. */
export function foreignMarkup(content: string, format: OutputFormatCode): Finding[] {
  const patterns = format === 'asciidoc'
    ? [/^\|?\s*:?-{3,}:?\s*\|/, /(?<!\\)\[[^\]]+\]\((?:https?:|\.{0,2}\/|#)[^)]*\)/]
    : [/^\|={3,}$/, /^={1,6}\s+\S/, /\blink:\S+\[[^\]]*\]/, /^image::\S+\[/];
  return proseLines(content, format).filter(line => patterns.some(pattern => pattern.test(line.text)));
}
