import { existsSync } from 'fs';
import { dirname, isAbsolute, join } from 'path';
import { z } from 'zod';
import { foreignMarkup, normalizeTitle, proseLines, type SectionState } from '../content-analysis.js';
import { parseDecisions } from '../decisions.js';
import { compareSections, type LoadedSection } from '../section-comparison.js';
import { analyzeSection } from '../section-reference.js';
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

export const arc42CheckDescription = `Check the arc42 documentation for gaps and contradictions that can be found without knowing the system: open placeholders, example values left from a template, missing parts, quality goals without an approach or a scenario, external partners that the building block view does not mention, incomplete or duplicate ADRs, broken links and images, and markup of the wrong format.

Use it before you call the documentation complete, and when you review existing documentation. It cannot tell whether statements are true. For that it returns questions: answer them with the code. This tool does not change files.`;

const findingSchema = z.object({
  severity: z.enum(['error', 'warning']),
  rule: z.string(),
  section: sectionSchema.optional(),
  comparedWith: sectionSchema.optional(),
  line: z.number().optional(),
  message: z.string()
});

export type CheckFinding = z.infer<typeof findingSchema>;

export const arc42CheckOutputSchema = responseSchema({
  workspaceRoot: z.string(),
  errors: z.number(),
  warnings: z.number(),
  findings: z.array(findingSchema),
  omitted: z.number().optional(),
  questions: z.array(z.object({ sections: z.array(sectionSchema), question: z.string() })).optional()
});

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
  const isRequested = (section?: Arc42Section) => section !== undefined && requested.includes(section);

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
    const { contradictions, expected, questions } = await compareSections(loaded, workspace.config.language);
    findings.push(...contradictions.map(contradiction => ({ severity: 'warning' as const, ...contradiction })));
    for (const finding of findings) {
      const hint = finding.section && expected[finding.section];
      if (hint && (finding.rule === 'no-content' || finding.rule === 'missing-section')) finding.message += `. ${hint}`;
    }

    const relevant = findings
      .filter(({ section, comparedWith }) => section === undefined || [section, comparedWith].some(isRequested))
      .sort((a, b) =>
        a.severity.localeCompare(b.severity) ||
        (a.section ?? '').localeCompare(b.section ?? '') ||
        (a.line ?? 0) - (b.line ?? 0));
    const toAnswer = questions.filter(({ sections }) => sections.some(isRequested));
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
        ...(relevant.length > MAX_FINDINGS && { omitted: relevant.length - MAX_FINDINGS }),
        ...(toAnswer.length > 0 && { questions: toAnswer })
      },
      nextSteps: [
        ...(relevant.length > 0 ? ['Fix the errors first. Ask the user for missing facts instead of inventing them'] : []),
        toAnswer.length > 0
          ? 'Answer the questions with the code base, and correct the documentation where the answer is no'
          : 'Compare the statements with the code base'
      ]
    };
  } catch (error: unknown) {
    return { success: false, message: `Failed to check the documentation: ${getErrorMessage(error)}` };
  }
}
