/**
 * Tests that all languages and formats offer the same template
 */

import { describe, expect, it } from 'vitest';
import type { OutputFormatCode } from '../../templates/formats/index.js';
import { templateProvider } from '../../templates/index.js';
import { SUPPORTED_LANGUAGE_CODES, type LanguageCode } from '../../templates/locales/index.js';
import { ARC42_SECTIONS, type Arc42Section } from '../../types.js';

interface Block {
  /** What has to be the same in all languages, or undefined for prose */
  shape?: string;
  /** What has to be the same in both formats, without the markup */
  text: string;
}

/** Links, bold, and escapes look different in the formats but mean the same. */
function plain(text: string): string {
  return text
    .replace(/(?:link:)?(https:\/\/[^\s[]+)\[([^\]]+)\]/g, '[$2]($1)')
    .replace(/\*|\\(?=\|)/g, '')
    .trim();
}

function cells(row: string): string[] {
  return row.trim().replace(/^\||\s\|$/g, '').split(/\s\|(?=\s?\S)/).map(plain);
}

function parse(content: string, format: OutputFormatCode): Block[] {
  const asciidoc = format === 'asciidoc';
  const lines = content.split('\n');
  const blocks: Block[] = [];
  const until = (from: number, end: string) => lines.indexOf(end, from);
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const heading = (asciidoc ? /^(=+) (.+)$/ : /^(#+) (.+)$/).exec(line);
    if (line.trim() === '' || /^\[(?:options|plantuml)/.test(line)) continue;
    if (heading) {
      blocks.push({ shape: `heading ${heading[1].length}`, text: heading[2] });
    } else if (line === (asciidoc ? '----' : '```plantuml')) {
      const end = until(index + 1, asciidoc ? '----' : '```');
      blocks.push({ shape: 'diagram', text: lines.slice(index + 1, end).join('\n') });
      index = end;
    } else if (line.startsWith('|')) {
      let end = index;
      if (asciidoc) end = until(index + 1, '|===');
      else while (lines[end + 1]?.startsWith('|')) end++;
      const rows = (asciidoc ? lines.slice(index + 1, end) : lines.slice(index, end + 1))
        .filter(row => row.trim() !== '' && !/^\|[-|]+\|$/.test(row))
        .map(cells);
      blocks.push({ shape: `table ${rows.map(row => row.length).join(' ')}`, text: JSON.stringify(rows) });
      index = end;
    } else {
      const text = line
        .replace(asciidoc ? /^\/\/ (.+)$/ : /^<!-- (.+) -->$/, 'hint: $1')
        .replace(asciidoc ? /^\* / : /^- /, 'item: ')
        .replace(asciidoc ? /^\. / : /^\d+\. /, 'step: ')
        .replace(/^\.(?=\S)/, '') // a block title in AsciiDoc, bold in Markdown
        .replace(asciidoc ? /^'''$/ : /^---$/, 'rule')
        .replace(asciidoc ? /^-- / : /^> (?:— )?/, '');
      blocks.push({ text: plain(text) });
    }
  }
  return blocks;
}

const blocksOf = (section: Arc42Section, language: LanguageCode, format: OutputFormatCode) =>
  parse(templateProvider.getTemplateForFormat(section, language, format), format);
const shapeOf = (blocks: Block[]) => blocks.flatMap(({ shape }) => shape ?? []);

describe('template structure', () => {
  it('reads headings, tables, and diagrams', () => {
    const shape = shapeOf(blocksOf('03_context_and_scope', 'EN', 'asciidoc'));
    expect(shape).toEqual(['heading 1', 'heading 2', 'diagram', 'table 3 3', 'heading 2', 'table 3 3 3']);
  });

  it('maps building blocks to the infrastructure in section 7', () => {
    const headings = blocksOf('07_deployment_view', 'EN', 'asciidoc').filter(({ shape }) => shape?.startsWith('heading'));
    expect(headings.map(({ text }) => text)).toContain('Mapping of Building Blocks to Infrastructure');
  });

  describe.each(SUPPORTED_LANGUAGE_CODES)('%s', language => {
    // AsciiDoc takes a line that is only [text] as attributes of the next block, and does not show it.
    it('has no placeholder that disappears in rendered AsciiDoc', () => {
      const lines = ARC42_SECTIONS.flatMap(section =>
        templateProvider.getTemplateForFormat(section, language, 'asciidoc').split('\n'));
      expect(lines.filter(line => /^\[(?!options=|plantuml,).*\]$/.test(line))).toEqual([]);
    });

    it.each(ARC42_SECTIONS)('has the same headings, tables, and diagrams as English in %s', section => {
      const expected = shapeOf(blocksOf(section, 'EN', 'asciidoc'));
      expect(shapeOf(blocksOf(section, language, 'asciidoc'))).toEqual(expected);
      expect(shapeOf(blocksOf(section, language, 'markdown'))).toEqual(expected);
    });

    it.each(ARC42_SECTIONS)('says the same in both formats in %s', section => {
      const texts = (format: OutputFormatCode) => blocksOf(section, language, format).map(({ text }) => text);
      expect(texts('markdown')).toEqual(texts('asciidoc'));
    });
  });
});
