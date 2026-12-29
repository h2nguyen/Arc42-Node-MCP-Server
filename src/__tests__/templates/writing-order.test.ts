/**
 * Tests for the recommended writing order, also in the texts that repeat it
 */

import { readFileSync } from 'fs';
import { describe, expect, it } from 'vitest';
import { WRITING_ORDER } from '../../templates/writing-order.js';
import { ARC42_SECTIONS } from '../../types.js';

const NUMBERS = WRITING_ORDER.map(({ section }) => Number(section.slice(0, 2)));

/** Section numbers in the order of the text, from "Section 3", "sections 2, 6, and 7", and "Sections 6–8" */
function sectionNumbers(text: string): number[] {
  return [...text.matchAll(/\bsections? (\d+(?:(?:–|, and |, | and )\d+)*)/gi)].flatMap(([, list]) =>
    list.split(/, and |, | and /).flatMap(part => {
      const [from, to = from] = part.split('–').map(Number);
      return Array.from({ length: to - from + 1 }, (_, index) => from + index);
    })
  );
}

function passage(file: string, start: string, end: string): string {
  const text = readFileSync(new URL(`../../../${file}`, import.meta.url), 'utf-8');
  const from = text.indexOf(start);
  expect(from, `"${start}" in ${file}`).toBeGreaterThan(-1);
  return text.slice(from, text.indexOf(end, from + start.length));
}

describe('writing order', () => {
  it('contains every section once, with a short reason', () => {
    expect(WRITING_ORDER.map(({ section }) => section).sort()).toEqual([...ARC42_SECTIONS]);
    for (const { why } of WRITING_ORDER) {
      expect(why).toMatch(/^[A-Z].*[^.]$/);
      expect(why.length).toBeLessThanOrEqual(100);
    }
  });

  it('is the same in the skill', () => {
    const table = passage('.claude/skills/arc42-docs-mcp/SKILL.md', '## Recommended Documentation Order', '\n---');
    const rows = table.split('\n').filter(line => line.startsWith('|')).map(line => line.split('|')[2]);
    expect(sectionNumbers(rows.join('\n'))).toEqual(NUMBERS);
  });

  it('is the same in the user guide', () => {
    const text = passage('docs/usage.md', 'You do not have to write the 12 sections in order', '\n## ');
    expect(sectionNumbers(text)).toEqual(NUMBERS);
  });
});
