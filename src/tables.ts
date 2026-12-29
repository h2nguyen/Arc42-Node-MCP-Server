/** Reads the tables of a section, for rules that compare names in them. */

import type { Finding } from './content-analysis.js';
import type { OutputFormatCode } from './templates/formats/index.js';

export interface Table {
  header: string[];
  rows: string[][];
}

interface Cell {
  text: string;
  columns: number;
  rows: number;
}

/** More than any real table has, so that a wrong number cannot fill the memory */
const MAX_SPAN = 100;

/** A cell of AsciiDoc starts with a bar, and may have a span and a style in front of it, such as "2+|", ".3+|", or "a|". */
const CELL_START = /(?:(?:^|\s)(?:(\d+)?(?:\.(\d+))?\+|\d+\*)?[<^>]?(?:\.[<^>])?[adehlmsv]?)?(?<!\\)\|/g;

/** The text of a cell without emphasis, and of links only their label. */
export function plainCell(cell: string): string {
  return cell
    .replace(/!?\[([^[\]]*)\]\([^()\s]*(?:\s"[^"]*")?\)/g, '$1')
    .replace(/(?:https?:\/\/|link:|xref:|mailto:)[^\s[\]]{0,500}\[([^[\]]*)\]/g, '$1')
    .replace(/<<[^<>,]*,([^<>]*)>>/g, '$1')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/[*`]|(?<![\p{L}\p{N}])_+|_+(?![\p{L}\p{N}])/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The first row counts as the header. Expects the lines of proseLines. */
export function tablesOf(lines: readonly Finding[], format: OutputFormatCode): Table[] {
  const grids = format === 'asciidoc' ? asciidocGrids(lines) : markdownGrids(lines);
  return grids
    .map(([header, ...rows]) => ({ header, rows: rows.filter(row => row.some(cell => cell !== '')) }))
    .filter(({ header, rows }) => header !== undefined && rows.length > 0);
}

function markdownGrids(lines: readonly Finding[]): string[][][] {
  const grids: string[][][] = [];
  let previous = -1;
  for (const { line, text } of lines) {
    if (!text.startsWith('|')) continue;
    if (line !== previous + 1) grids.push([]);
    previous = line;
    if (/^[\s:|-]+$/.test(text) && text.includes('-') && grids.at(-1)!.length === 1) continue;
    grids.at(-1)!.push(text.replace(/^\||(?<!\\)\|$/g, '').split(/(?<!\\)\|/).map(plainCell));
  }
  return grids;
}

function asciidocGrids(lines: readonly Finding[]): string[][][] {
  const grids: string[][][] = [];
  let cells: Cell[] | undefined;
  let attributes = '';
  let width = 0;
  const close = () => {
    if (cells && cells.length > 0) grids.push(layOut(cells, width));
    cells = undefined;
    attributes = '';
  };
  for (const { text } of lines) {
    if (/^\|={3,}$/.test(text)) {
      if (cells) close();
      else [cells, width] = [[], columnsOf(attributes)];
    } else if (cells) {
      const starts = [...text.matchAll(CELL_START)];
      const continued = text.slice(0, starts[0]?.index ?? text.length).trim();
      if (continued && cells.length > 0) cells.at(-1)!.text += ` ${continued}`;
      const added = starts.map(({ 0: bar, 1: columns, 2: rows, index }, at) => ({
        text: text.slice(index + bar.length, starts[at + 1]?.index ?? text.length),
        columns: Number(columns ?? 1),
        rows: Number(rows ?? 1)
      }));
      // The first line tells the number of columns, unless "cols" names more of them.
      if (cells.length === 0) width = Math.max(width, Math.min(added.reduce((sum, cell) => sum + cell.columns, 0), MAX_SPAN));
      cells.push(...added);
    } else if (text.startsWith('[')) {
      // [cols="1,2"] and [%header] may stand on lines of their own.
      attributes += text;
    } else if (!text.startsWith('.')) {
      attributes = '';
    }
  }
  close();
  return grids;
}

/** The number of columns in [cols="1,2*,3a"], or 0 without the attribute. */
function columnsOf(attributes: string): number {
  const cols = /\bcols\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s,\]]+))/.exec(attributes);
  if (!cols) return 0;
  const count = (cols[1] ?? cols[2] ?? cols[3]).split(/[,;]/)
    .reduce((sum, column) => sum + Number(/^\s*(\d+)\*/.exec(column)?.[1] ?? 1), 0);
  return Math.min(count, MAX_SPAN);
}

/** The cells may be spread over the lines in any way; only the width makes rows of them. */
function layOut(cells: readonly Cell[], width: number): string[][] {
  const grid: string[][] = [];
  let row = 0;
  let column = 0;
  for (const cell of cells) {
    while (grid[row]?.[column] !== undefined) {
      if (++column >= width) [row, column] = [row + 1, 0];
    }
    for (let down = 0; down < Math.min(cell.rows, MAX_SPAN); down++) {
      for (let right = 0; right < cell.columns && column + right < width; right++) {
        (grid[row + down] ??= [])[column + right] = down + right === 0 ? plainCell(cell.text) : '';
      }
    }
  }
  return grid.map(cellsOfRow => Array.from({ length: width }, (_, index) => cellsOfRow[index] ?? ''));
}
