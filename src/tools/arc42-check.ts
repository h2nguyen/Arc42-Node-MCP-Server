import { existsSync } from 'fs';
import { dirname, isAbsolute, join } from 'path';
import { z } from 'zod';
import {
  foreignMarkup,
  headingsOf,
  normalizeTitle,
  proseLines,
  type ContentAnalysis,
  type SectionState
} from '../content-analysis.js';
import { parseDecisions } from '../decisions.js';
import { analyzeSection, getPartTitles } from '../section-reference.js';
import { ADR_LABELS } from '../templates/adr-labels.js';
import type { OutputFormatCode } from '../templates/index.js';
import { ARC42_SECTIONS, getErrorMessage, isArc42Section, type Arc42Section, type ToolContext, type ToolResponse } from '../types.js';
import { findSectionFile, openWorkspace, readSection, sectionCandidates, type Workspace } from '../workspace.js';
import { responseSchema, sectionSchema, targetFolderSchema } from './schemas.js';

const MAX_FINDINGS = 40;

export const arc42CheckInputSchema = {
  sections: z.array(sectionSchema).optional().describe('Report findings for these sections only. Default: all sections'),
  targetFolder: targetFolderSchema
};

export const arc42CheckDescription = `Check the arc42 documentation for gaps and contradictions that can be found without knowing the system: open placeholders, example values left from a template, missing parts, quality goals without a requirement or scenario, incomplete or duplicate ADRs, broken links and images, and markup of the wrong format.

Use it before you call the documentation complete, and when you review existing documentation. It cannot tell whether statements are true: compare them with the code yourself. This tool does not change files.`;

const findingSchema = z.object({
  severity: z.enum(['error', 'warning']),
  rule: z.string(),
  section: sectionSchema.optional(),
  line: z.number().optional(),
  message: z.string()
});

export type CheckFinding = z.infer<typeof findingSchema>;

export const arc42CheckOutputSchema = responseSchema({
  workspaceRoot: z.string(),
  errors: z.number(),
  warnings: z.number(),
  findings: z.array(findingSchema),
  omitted: z.number().optional()
});

interface LoadedSection {
  section: Arc42Section;
  path: string;
  format: OutputFormatCode;
  content: string;
  analysis: ContentAnalysis;
}

function checkStructure({ section, content, format, analysis }: LoadedSection): CheckFinding[] {
  const { state, placeholders, missingParts, examples } = analysis;
  if (state === 'empty' || state === 'template') {
    return [{
      severity: 'warning',
      rule: 'no-content',
      section,
      message: state === 'empty'
        ? 'The section is empty. Write it, or state in one sentence why it does not apply'
        : 'The section contains only the template text'
    }];
  }
  const findings: CheckFinding[] = [];
  if (placeholders.length > 0) {
    const examples = placeholders.slice(0, 3).map(({ line, text }) => `${text} (line ${line})`).join(', ');
    findings.push({
      severity: 'warning',
      rule: 'open-placeholder',
      section,
      line: placeholders[0].line,
      message: `${placeholders.length} open ${placeholders.length === 1 ? 'placeholder' : 'placeholders'}: ${examples}`
    });
  }
  // The abbreviations in the glossary template are correct in every project.
  if (examples.length > 0 && section !== '12_glossary') {
    findings.push({
      severity: 'warning',
      rule: 'template-example',
      section,
      line: examples[0].line,
      message: `${examples.length} table ${examples.length === 1 ? 'row still has' : 'rows still have'} the example values of the template: ${examples[0].text}`
    });
  }
  for (const part of missingParts) {
    findings.push({ severity: 'warning', rule: 'missing-part', section, message: `There is no heading for "${part}"` });
  }
  const [foreign, ...more] = foreignMarkup(content, format);
  if (foreign) {
    findings.push({
      severity: 'error',
      rule: 'wrong-markup',
      section,
      line: foreign.line,
      message: `This is not ${format} markup: ${foreign.text.slice(0, 80)}${more.length > 0 ? ` (and ${more.length} more lines)` : ''}`
    });
  }
  return findings;
}

const LINK_PATTERNS: Record<OutputFormatCode, RegExp> = {
  markdown: /!?\[[^\]]*\]\(<?([^)\s>]+)>?(?:\s+"[^"]*")?\)/g,
  asciidoc: /(?:image::?|link:|include::|xref:)([^[\s]+)\[/g
};

function checkLinks(workspace: Workspace, { section, path, content, format }: LoadedSection): CheckFinding[] {
  const findings: CheckFinding[] = [];
  for (const { line, text } of proseLines(content, format)) {
    for (const [, target] of text.matchAll(LINK_PATTERNS[format])) {
      const file = target.split('#')[0];
      // Links with a scheme, anchors, and AsciiDoc attributes are not files.
      if (!file || /^[a-z][a-z\d+.-]*:/i.test(file) || file.includes('{')) continue;
      const name = decodeURIComponentSafe(file);
      // A network address. On Windows, looking for it would sign in to that server.
      if (/^[\\/]{2}/.test(name)) continue;
      const candidates = isAbsolute(name)
        ? [name]
        : [dirname(path), join(workspace.root, 'images'), workspace.root].map(base => join(base, name));
      if (!candidates.some(existsSync)) {
        findings.push({ severity: 'error', rule: 'broken-link', section, line, message: `File not found: ${file}` });
      }
    }
  }
  return findings;
}

function decodeURIComponentSafe(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

function checkDecisions(workspace: Workspace, loaded: LoadedSection): CheckFinding[] {
  const { section, content, format } = loaded;
  const findings: CheckFinding[] = [];
  const seen = new Map<number, number>();
  for (const record of parseDecisions(content, format)) {
    const id = `ADR-${record.digits}`;
    const first = seen.get(record.number);
    if (first === undefined) seen.set(record.number, record.line);
    else {
      findings.push({
        severity: 'error', rule: 'duplicate-decision', section, line: record.line,
        message: `${id} is already used in line ${first}`
      });
    }
    const body = ` ${normalizeTitle(record.body)} `;
    // As part of a word, "hệ quả" is also in "hệ quản trị" and "có thể quản lý".
    const states = (label: string) =>
      body.includes(workspace.config.language === 'VI' ? ` ${normalizeTitle(label)} ` : normalizeTitle(label));
    const missing = (['status', 'context', 'decision', 'consequences'] as const).filter(field =>
      ![ADR_LABELS[workspace.config.language], ADR_LABELS.EN].some(labels => states(labels[field]))
    );
    if (missing.length > 0) {
      findings.push({
        severity: 'warning', rule: 'incomplete-decision', section, line: record.line,
        message: `${id} does not state: ${missing.join(', ')}`
      });
    }
  }
  return findings;
}

function plain(cell: string): string {
  return cell.replace(/[*_`]/g, '').trim();
}

/** The names in the quality goals table (or list) of section 1. */
export function extractQualityGoals(content: string, format: OutputFormatCode, titles: string[]): string[] {
  const headings = headingsOf(content, format);
  const accepted = titles.map(normalizeTitle);
  const start = headings.findIndex(({ text }) => accepted.some(title => normalizeTitle(text).includes(title)));
  if (start < 0) return [];
  const end = headings.slice(start + 1).find(heading => heading.level <= headings[start].level)?.line ?? Infinity;
  const lines = proseLines(content, format).filter(({ line }) => line > headings[start].line && line < end);

  const rows = lines
    .filter(({ text }) => text.startsWith('|') && !/^\|(?:={3,}|[\s:|-]+)$/.test(text))
    .map(({ text }) => text.replace(/^\||\|$/g, '').split('|').map(plain));
  if (rows.length > 1) {
    const isRank = (cell: string) => /^(?:\d+\.?|[a-z]{1,4}-?\d+|high|medium|low|hoch|mittel|niedrig|cao|trung bình|thấp)?$/i.test(cell);
    // One cell per line is common in AsciiDoc; the header row tells the width.
    const width = Math.max(...rows.map(row => row.length));
    const cells = rows.every(row => row.length === width)
      ? rows
      : chunk(rows.slice(1).flat(), rows[0].length);
    const [, ...body] = rows.every(row => row.length === width) ? cells : [rows[0], ...cells];
    return body.map(row => row.find(cell => !isRank(cell)) ?? '').filter(goal => goal && !goal.startsWith('['));
  }
  return lines
    .map(({ text }) => /^(?:[-*.]|\d+\.)\s+(?:\*{1,2}([^*]+)\*{1,2}|(.+?)(?:[:–—]|\s-\s|$))/.exec(text))
    .map(match => plain(match?.[1] ?? match?.[2] ?? '').replace(/:$/, ''))
    .filter(goal => goal && !goal.startsWith('['));
}

function chunk<T>(items: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) => items.slice(index * size, (index + 1) * size));
}

/** Word stems, so that "Secure" matches "Security" and "Sicherheit" "Sicherheitsszenarien". */
function stems(text: string): string[] {
  return normalizeTitle(text).split(' ')
    .filter(word => word.length >= 4 || /[^\p{Script=Latin}\p{Script=Cyrillic}]/u.test(word))
    .map(word => word.slice(0, 5));
}

/** A Vietnamese syllable without tone marks. Anything else, such as "latency", is a foreign word. */
const VIETNAMESE_SYLLABLE = /^(?:ngh?|gh|gi|kh|nh|ph|qu|th|tr|ch|[bcdđghklmnprstvx])?[aeiouy]{1,3}(?:ch|ng|nh|[cmnpt])?$/;

/**
 * Vietnamese puts a space between syllables, not words, and "tính", "độ", or "khả năng" starts most quality goals.
 * So two neighboring syllables of the rest have to match, or a foreign word. The spaces mark the word boundaries.
 */
function vietnameseStems(text: string): string[] {
  const syllables = normalizeTitle(text).replace(/^(?:tinh|đo|kha nang) (?=\S+ )/, '').split(' ');
  const pairs = syllables.slice(1).map((syllable, index) => `${syllables[index]} ${syllable}`);
  const foreign = syllables.filter(word => /^[a-z]{2,}$/.test(word) && !VIETNAMESE_SYLLABLE.test(word));
  return [
    // "sử dụng" is also the everyday verb "to use", so usability needs "dễ sử".
    ...(pairs.length > 0 ? pairs.filter(pair => pair !== 'su dung') : syllables.filter(Boolean)).map(term => ` ${term} `),
    ...foreign.map(word => word.length < 5 ? ` ${word} ` : ` ${word.slice(0, 5)}`)
  ];
}

async function checkQualityGoals(workspace: Workspace, loaded: Map<Arc42Section, LoadedSection>): Promise<CheckFinding[]> {
  const goalsSection = loaded.get('01_introduction_and_goals');
  const requirements = loaded.get('10_quality_requirements');
  const isWritten = (item?: LoadedSection): item is LoadedSection =>
    item !== undefined && item.analysis.state !== 'empty' && item.analysis.state !== 'template';
  if (!isWritten(goalsSection) || !isWritten(requirements)) return [];

  const titles = (await getPartTitles('01_introduction_and_goals', workspace.config.language))[1];
  const text = ` ${normalizeTitle(requirements.content)} `;
  const stemsOf = workspace.config.language === 'VI' ? vietnameseStems : stems;
  return extractQualityGoals(goalsSection.content, goalsSection.format, titles)
    .filter(goal => stemsOf(goal).length > 0 && !stemsOf(goal).some(stem => text.includes(stem)))
    .map(goal => ({
      severity: 'warning',
      rule: 'goal-without-requirement',
      section: '10_quality_requirements',
      message: `Quality goal "${goal}" from section 1 is not mentioned here. Add a requirement or a measurable scenario for it`
    }));
}

export async function arc42CheckHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  const opened = openWorkspace(context, args.targetFolder as string | undefined);
  if (!opened.ok) return opened.response;
  const workspace = opened.value;
  const requested = Array.isArray(args.sections) && args.sections.length > 0
    ? args.sections.filter(isArc42Section)
    : ARC42_SECTIONS;

  try {
    const findings: CheckFinding[] = [];
    if (workspace.config.problem) {
      findings.push({ severity: 'error', rule: 'invalid-config', message: workspace.config.problem });
    }

    const loaded = new Map<Arc42Section, LoadedSection>();
    for (const section of ARC42_SECTIONS) {
      const file = findSectionFile(workspace, section);
      const content = file && await readSection(file.path);
      if (!file || content === undefined) {
        findings.push({ severity: 'warning', rule: 'missing-section', section, message: 'The section file does not exist' });
        continue;
      }
      if (sectionCandidates(workspace, section).length > 1) {
        findings.push({
          severity: 'error', rule: 'duplicate-file', section,
          message: `The section exists as .adoc and .md. In use: ${file.path}. Ask the user which one to delete`
        });
      }
      if (content.includes('\uFFFD')) {
        findings.push({
          severity: 'error', rule: 'invalid-encoding', section,
          message: 'The file is not encoded in UTF-8, so the tools do not write to it. Convert it to UTF-8'
        });
      }
      const analysis = await analyzeSection(content, section, file.format, workspace.config.language);
      loaded.set(section, { section, ...file, content, analysis });
    }

    for (const item of loaded.values()) {
      findings.push(...checkStructure(item), ...checkLinks(workspace, item));
    }
    const decisions = loaded.get('09_architecture_decisions');
    if (decisions) findings.push(...checkDecisions(workspace, decisions));
    findings.push(...await checkQualityGoals(workspace, loaded));

    const relevant = findings
      .filter(finding => finding.section === undefined || requested.includes(finding.section))
      .sort((a, b) =>
        a.severity.localeCompare(b.severity) ||
        (a.section ?? '').localeCompare(b.section ?? '') ||
        (a.line ?? 0) - (b.line ?? 0));
    const errors = relevant.filter(finding => finding.severity === 'error').length;
    const written = [...loaded.values()].filter(({ analysis }) => analysis.state === ('written' satisfies SectionState)).length;
    return {
      success: true,
      message: relevant.length === 0
        ? 'No gaps or contradictions found. Whether the statements are true still needs a comparison with the code'
        : `${errors} errors, ${relevant.length - errors} warnings; ${written}/${ARC42_SECTIONS.length} sections written`,
      data: {
        workspaceRoot: workspace.root,
        errors,
        warnings: relevant.length - errors,
        findings: relevant.slice(0, MAX_FINDINGS),
        ...(relevant.length > MAX_FINDINGS && { omitted: relevant.length - MAX_FINDINGS })
      },
      nextSteps: relevant.length === 0
        ? ['Compare the statements with the code base']
        : ['Fix the errors first. Ask the user for missing facts instead of inventing them']
    };
  } catch (error: unknown) {
    return { success: false, message: `Failed to check the documentation: ${getErrorMessage(error)}` };
  }
}
