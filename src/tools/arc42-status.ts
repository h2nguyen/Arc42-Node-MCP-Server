import { stat } from 'fs/promises';
import { z } from 'zod';
import { analyzeSection } from '../section-reference.js';
import type { SectionState } from '../content-analysis.js';
import { getArc42ReferenceString, templateProvider } from '../templates/index.js';
import {
  ARC42_SECTIONS,
  countWords,
  getErrorMessage,
  type Arc42Section,
  type ToolContext,
  type ToolResponse
} from '../types.js';
import { findSectionFile, openWorkspace, readSection, revisionOf, type Workspace } from '../workspace.js';
import { responseSchema, stateSchema, targetFolderSchema } from './schemas.js';

export const arc42StatusInputSchema = {
  detail: z.enum(['concise', 'full']).optional().default('concise').describe(
    '"full" adds title, path, revision, open placeholders, and missing parts of each section'
  ),
  targetFolder: targetFolderSchema
};

export const arc42StatusDescription = `Check the status of the arc42 documentation: language, format, and the state of each section.

Call it once when you start to work on an existing workspace. Writing tools report the new state themselves.

States: missing (no file), empty (only a heading), template (template text without own content), in-progress (open placeholders or missing parts), written. "written" describes the structure only and says nothing about whether the content is correct; use arc42-check for a review.`;

const sectionStatusSchema = z.object({
  state: stateSchema,
  wordCount: z.number().optional(),
  title: z.string().optional(),
  path: z.string().optional(),
  format: z.string().optional(),
  revision: z.string().optional(),
  lastModified: z.string().optional(),
  openPlaceholders: z.array(z.string()).optional(),
  missingParts: z.array(z.string()).optional()
});

export const arc42StatusOutputSchema = responseSchema({
  projectName: z.string(),
  workspaceRoot: z.string(),
  language: z.string(),
  format: z.enum(['markdown', 'asciidoc']),
  progress: z.record(z.string(), z.number()),
  sections: z.record(z.string(), sectionStatusSchema),
  arc42Template: z.string().optional(),
  warnings: z.array(z.string()).optional()
});

/** Most valuable sections first; the same order as in the workflow guide of the skill */
const WRITING_ORDER: readonly Arc42Section[] = [
  '01_introduction_and_goals',
  '03_context_and_scope',
  '04_solution_strategy',
  '05_building_block_view',
  '09_architecture_decisions',
  '02_architecture_constraints',
  '06_runtime_view',
  '07_deployment_view',
  '08_concepts',
  '10_quality_requirements',
  '11_technical_risks',
  '12_glossary'
];

async function describeSection(workspace: Workspace, section: Arc42Section, full: boolean) {
  const { language } = workspace.config;
  const title = full ? { title: templateProvider.getSectionMetadata(section, language).title } : {};
  const file = findSectionFile(workspace, section);
  const content = file && await readSection(file.path);
  if (!file || content === undefined) return { state: 'missing' as SectionState, ...title };

  const { state, placeholders, missingParts } = await analyzeSection(content, section, file.format, language);
  const summary = { state: state as SectionState, ...(state !== 'empty' && { wordCount: countWords(content) }) };
  if (!full) return summary;
  return {
    ...summary,
    ...title,
    path: file.path,
    format: file.format,
    revision: revisionOf(content),
    lastModified: (await stat(file.path)).mtime.toISOString(),
    ...(placeholders.length > 0 && { openPlaceholders: placeholders.map(({ line, text }) => `line ${line}: ${text}`) }),
    ...(missingParts.length > 0 && { missingParts })
  };
}

export async function arc42StatusHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  const opened = openWorkspace(context, args.targetFolder as string | undefined);
  if (!opened.ok) return opened.response;
  const workspace = opened.value;
  const { config, root, others } = workspace;
  const full = args.detail === 'full';

  try {
    const entries = await Promise.all(ARC42_SECTIONS.map(
      async section => [section, await describeSection(workspace, section, full)] as const
    ));
    const sections = Object.fromEntries(entries);
    const progress: Partial<Record<SectionState, number>> = {};
    for (const [, { state }] of entries) progress[state] = (progress[state] ?? 0) + 1;

    const warnings = [
      ...(config.problem ? [config.problem] : []),
      ...(others.length > 0
        ? [`The project also has arc42 documentation in ${others.join(' and ')}, which the tools do not use. Ask the user which one to keep`]
        : [])
    ];
    const next = WRITING_ORDER.find(section => sections[section].state !== 'written');
    return {
      success: true,
      message: `${progress.written ?? 0}/${ARC42_SECTIONS.length} sections written`,
      data: {
        projectName: config.projectName,
        workspaceRoot: root,
        language: config.language,
        format: config.format,
        progress,
        sections,
        ...(full && { arc42Template: getArc42ReferenceString(config.language) }),
        ...(warnings.length > 0 && { warnings })
      },
      nextSteps: [
        next
          ? `Continue with ${next} (${sections[next].state})`
          : 'Review the documentation with arc42-check'
      ]
    };
  } catch (error: unknown) {
    return { success: false, message: `Failed to check status: ${getErrorMessage(error)}` };
  }
}
