/**
 * Tests for reading tables
 */

import { describe, expect, it } from 'vitest';
import { proseLines } from '../content-analysis.js';
import { plainCell, tablesOf } from '../tables.js';

const asciidoc = (content: string) => tablesOf(proseLines(content, 'asciidoc'), 'asciidoc');
const markdown = (content: string) => tablesOf(proseLines(content, 'markdown'), 'markdown');
const GOALS = [{ header: ['Prio', 'Goal'], rows: [['1', 'Speed'], ['2', 'Safety']] }];

describe('tablesOf', () => {
  it.each([
    ['one row per line', '|===\n|Prio |Goal\n|1 |*Speed*\n|2 |Safety\n|==='],
    ['one cell per line', '|===\n|Prio |Goal\n\n|1\n|Speed\n\n|2\n|Safety\n|==='],
    ['one cell per line, also in the header', '[cols="1,2", options="header"]\n|===\n|Prio\n|Goal\n\n|1\n|Speed\n\n|2\n|Safety\n|==='],
    ['repeated columns', '[%header,cols=2*]\n|===\n|Prio\n|Goal\n|1\n|Speed\n|2\n|Safety\n|==='],
    ['no spaces', '|===\n|Prio|Goal\n|1|Speed\n|2|Safety\n|==='],
    ['styles', '[cols="1,2"]\n|===\nh|Prio h|Goal\n^|1 a|Speed\n.^|2 |Safety\n|==='],
    ['attributes on several lines', '[cols="1,2"]\n[[goals]]\n[%header]\n.Goals\n|===\n|Prio\n|Goal\n\n|1\n|Speed\n\n|2\n|Safety\n|==='],
    ['fewer columns in the attribute', '[cols="1"]\n|===\n|Prio |Goal\n|1 |Speed\n|2 |Safety\n|==='],
    ['the attributes of another block before', '[cols="1,1,1"]\nText\n\n|===\n|Prio |Goal\n|1 |Speed\n|2 |Safety\n|==='],
    ['a title', '[cols="1,2"]\n.The goals\n|===\n|Prio |Goal\n|1 |Speed\n|2 |Safety\n|===']
  ])('reads AsciiDoc with %s', (_, content) => {
    expect(asciidoc(content)).toEqual(GOALS);
  });

  it.each([
    ['closing bars', '| Prio | Goal |\n|---|:---:|\n| 1 | **Speed** |\n| 2 | Safety |'],
    ['no closing bars', '|Prio|Goal\n|-|-\n|1|Speed\n|2|Safety']
  ])('reads Markdown with %s', (_, content) => {
    expect(markdown(content)).toEqual(GOALS);
  });

  // A lost cell would move all cells behind it into the wrong column.
  it('keeps cells that only contain a dash', () => {
    const rows = [['Mail', '-'], ['Bank', '---'], ['Shop', 'Books']];
    expect(asciidoc('[cols="1,1"]\n|===\n| Partner | Input\n\n| Mail\n| -\n\n| Bank\n| ---\n\n| Shop\n| Books\n|===')[0].rows).toEqual(rows);
    expect(markdown('| Partner | Input |\n|---|---|\n| Mail | - |\n| Bank | --- |\n| Shop | Books |')[0].rows).toEqual(rows);
  });

  it('keeps the columns if cells span others', () => {
    expect(asciidoc('|===\n|Partner |Channel |Format\n.2+|Bank |REST |JSON\n|File |CSV\n2+|Shop |XML\n|Mail |SMTP |MIME\n|===')[0].rows)
      .toEqual([['Bank', 'REST', 'JSON'], ['', 'File', 'CSV'], ['Shop', '', 'XML'], ['Mail', 'SMTP', 'MIME']]);
  });

  it('adds following lines to the cell', () => {
    expect(asciidoc('[cols="1,1"]\n|===\n|Partner |Input\n|Bank\na|Two ways:\n\n* REST\n* files |Shop\n|Books\n|===')[0].rows)
      .toEqual([['Bank', 'Two ways: REST files'], ['Shop', 'Books']]);
  });

  it('separates tables, and ignores bars that belong to the text', () => {
    expect(markdown('| A |\n|---|\n| x \\| y |\n\n| B |\n|---|\n| z |').map(({ header, rows }) => [header, rows]))
      .toEqual([[['A'], [['x \\| y']]], [['B'], [['z']]]]);
    expect(asciidoc('|===\n|A |B\n|x \\| y |z\n|===\n\ntext | more\n\n|===\n|C |D\n|1 |2\n|===').map(({ rows }) => rows))
      .toEqual([[['x \\| y', 'z']], [['1', '2']]]);
  });

  it('survives huge spans and unfinished tables', () => {
    expect(asciidoc('[cols="999999999*"]\n|===\n999999999.999999999+|A\n|B')[0].header).toHaveLength(100);
    expect(asciidoc('|===\n|===\n\n|===')).toEqual([]);
    expect(markdown('| only a header |')).toEqual([]);
  });
});

describe('plainCell', () => {
  it.each([
    ['*Bold* and `code`', 'Bold and code'],
    ['_Mail_ via my_queue', 'Mail via my_queue'],
    ['[Stripe](https://stripe.com "Payments")', 'Stripe'],
    ['https://stripe.com[Stripe]', 'Stripe'],
    ['link:bank.adoc[Bank]', 'Bank'],
    ['<<bank,Bank>>', 'Bank'],
    ['[Name of the system]', '[Name of the system]']
  ])('turns %s into %s', (cell, expected) => {
    expect(plainCell(cell)).toBe(expected);
  });
});
