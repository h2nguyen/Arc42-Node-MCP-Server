import { mkdir } from 'fs/promises';
import { z } from 'zod';
import { foreignMarkup } from '../content-analysis.js';
import { analyzeSection } from '../section-reference.js';
import { countWords, getErrorMessage, type Arc42Section, type ToolContext, type ToolResponse } from '../types.js';
import {
  backupSection,
  isSectionStub,
  openWorkspace,
  readSectionForWriting,
  revisionOf,
  sectionFileForWriting,
  sectionWarnings,
  withSectionLock,
  writeSection,
  type SectionFile,
  type Workspace
} from '../workspace.js';
import { nextStepsAfterWrite } from './next-steps.js';
import { requireSection, responseSchema, sectionSchema, stateSchema, targetFolderSchema } from './schemas.js';

export const updateSectionInputSchema = {
  section: sectionSchema.describe('The section to write'),
  content: z.string().describe('The content, in the format of the workspace (asciidoc or markdown)'),
  mode: z.enum(['replace', 'append']).optional().default('replace').describe(
    '"replace" OVERWRITES the whole section file. "append" adds the content at the end.'
  ),
  expectedRevision: z.string().optional().describe(
    'The revision get-section returned. With it, a replace fails if somebody changed the section in the meantime.'
  ),
  targetFolder: targetFolderSchema
};

export const updateSectionDescription = `Update content of an arc42 section: write the whole section (mode "replace") or add to its end (mode "append").

Use it to write a section for the first time or to rewrite it. For smaller changes use edit-section, and for architecture decisions use add-decision.

"replace" OVERWRITES the section. Read it with get-section first and pass the returned revision as expectedRevision, so that changes made by others are not lost. Without expectedRevision the previous version is kept as a backup and the response names its path.

The response reports the new revision, the state of the section, and open placeholders. nextSteps names related sections to compare with, and the next unfinished section. So there is no need to call arc42-status after each write.`;

/** What every tool reports after it wrote a section */
export const writeResultShape = {
  section: sectionSchema,
  path: z.string(),
  format: z.enum(['markdown', 'asciidoc']),
  wordCount: z.number(),
  revision: z.string(),
  state: stateSchema,
  openPlaceholders: z.array(z.string()).optional(),
  missingParts: z.array(z.string()).optional(),
  warnings: z.array(z.string()).optional()
};

export const updateSectionOutputSchema = responseSchema({
  ...writeResultShape,
  mode: z.enum(['replace', 'append']),
  backupPath: z.string().optional()
});

const REPORTED_PLACEHOLDERS = 5;

/** Describe a section after a write, so the agent can act without another call. */
export async function describeWrite(
  workspace: Workspace,
  section: Arc42Section,
  file: SectionFile,
  content: string
) {
  const { state, placeholders, missingParts } = await analyzeSection(
    content, section, file.format, workspace.config.language
  );
  const foreign = foreignMarkup(content, file.format);
  const warnings = [
    ...(foreign.length > 0
      ? [`Line ${foreign[0].line} is not ${file.format} markup: ${foreign[0].text.slice(0, 80)}`]
      : []),
    ...sectionWarnings(workspace, section, file)
  ];
  const shown = placeholders.slice(0, REPORTED_PLACEHOLDERS).map(({ line, text }) => `line ${line}: ${text}`);
  if (placeholders.length > shown.length) shown.push(`and ${placeholders.length - shown.length} more`);
  return {
    section,
    path: file.path,
    format: file.format,
    wordCount: countWords(content),
    revision: revisionOf(content),
    state,
    ...(shown.length > 0 && { openPlaceholders: shown }),
    ...(missingParts.length > 0 && { missingParts }),
    ...(warnings.length > 0 && { warnings })
  };
}

/** Refuse to write if the section is not the one that the agent read. */
export function revisionConflict(
  section: Arc42Section,
  expectedRevision: string | undefined,
  existing: string
): ToolResponse | undefined {
  if (expectedRevision === undefined || expectedRevision === revisionOf(existing)) return undefined;
  return {
    success: false,
    message: `Section ${section} changed since you read it, nothing was written. Read it again with get-section, merge your changes, and retry with the new revision.`
  };
}

export async function updateSectionHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  const section = requireSection(args.section);
  if (typeof section !== 'string') return section;
  const content = args.content;
  if (typeof content !== 'string' || content === '') {
    return { success: false, message: 'The content parameter is required.' };
  }
  const mode = args.mode === 'append' ? 'append' : 'replace';
  const expectedRevision = args.expectedRevision as string | undefined;

  const opened = openWorkspace(context, args.targetFolder as string | undefined);
  if (!opened.ok) return opened.response;

  try {
    await mkdir(opened.value.sectionsDir, { recursive: true });
    return await withSectionLock(opened.value, section, async workspace => {
      const file = sectionFileForWriting(workspace, section);
      const existing = await readSectionForWriting(file.path);

      const conflict = revisionConflict(section, expectedRevision, existing ?? '');
      if (conflict) return conflict;

      let backupPath: string | undefined;
      let next = content;
      if (mode === 'append' && existing) {
        const joined = `${existing.trimEnd()}\n\n${content}`;
        next = existing.includes('\r\n') ? joined.replace(/\r?\n/g, '\r\n') : joined;
      } else if (
        existing !== undefined && existing !== content && expectedRevision === undefined &&
        !isSectionStub(existing, section, file.format)
      ) {
        backupPath = await backupSection(workspace, section, file);
      }
      await writeSection(workspace, section, file.path, next);

      const result = await describeWrite(workspace, section, file, next);
      return {
        success: true,
        message: `Section ${section} updated successfully (${mode}, ${file.format})`,
        data: { ...result, mode, ...(backupPath && { backupPath }) },
        nextSteps: await nextStepsAfterWrite(workspace, result)
      };
    });
  } catch (error: unknown) {
    return { success: false, message: `Failed to update section: ${getErrorMessage(error)}` };
  }
}
