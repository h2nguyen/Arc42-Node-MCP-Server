/**
 * Architecture decision records inside section 9
 */

import { headingsOf } from './content-analysis.js';
import type { OutputFormatCode } from './templates/formats/index.js';

export interface DecisionRecord {
  number: number;
  /** Digits as written, to continue the numbering in the same style */
  digits: string;
  title: string;
  level: number;
  line: number;
  /** First line after the record */
  endLine: number;
  /** Everything up to the next heading of the same or a higher level */
  body: string;
}

const DECISION_HEADING = /^(?:\d+(?:\.\d+)*\.?\s+)?ADR[-\s]?(\d+)\b[\s:：.–—-]*(.*)$/i;

/** All numbered decisions, without the bracketed examples of the template. */
export function parseDecisions(content: string, format: OutputFormatCode): DecisionRecord[] {
  const headings = headingsOf(content, format);
  const lines = content.split(/\r?\n/);
  return headings.flatMap((heading, index) => {
    const match = DECISION_HEADING.exec(heading.text);
    if (!match || /^\[.*\]$/.test(match[2].trim())) return [];
    let endLine = headings.slice(index + 1).find(other => other.level <= heading.level)?.line ?? lines.length + 1;
    // Anchors and attributes above the next heading belong to that heading.
    while (endLine <= lines.length && /^\[.+\]$/.test(lines[endLine - 2].trim())) endLine--;
    return [{
      number: Number(match[1]),
      digits: match[1],
      title: match[2].trim(),
      level: heading.level,
      line: heading.line,
      endLine,
      body: lines.slice(heading.line, endLine - 1).join('\n')
    }];
  });
}
