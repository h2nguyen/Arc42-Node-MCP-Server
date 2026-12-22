import { stat } from 'fs/promises';
import { z } from 'zod';
import { templateProvider } from '../templates/index.js';
import { countWords, getErrorMessage, type ToolContext, type ToolResponse } from '../types.js';
import { findSectionFile, openWorkspace, readSection, revisionOf, sectionWarnings } from '../workspace.js';
import { requireSection, responseSchema, sectionSchema, targetFolderSchema } from './schemas.js';

export const getSectionInputSchema = {
  section: sectionSchema.describe('The section to read'),
  targetFolder: targetFolderSchema
};

export const getSectionDescription = `Read content of an arc42 section, with its revision and file metadata.

Use it before you change a section, and to review existing documentation. Pass the returned revision to update-section as expectedRevision.`;

export const getSectionOutputSchema = responseSchema({
  section: sectionSchema,
  title: z.string(),
  language: z.string(),
  format: z.enum(['markdown', 'asciidoc']),
  revision: z.string(),
  content: z.string(),
  metadata: z.object({
    path: z.string(),
    lastModified: z.string(),
    wordCount: z.number(),
    size: z.number()
  }),
  warnings: z.array(z.string()).optional()
});

export async function getSectionHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  const section = requireSection(args.section);
  if (typeof section !== 'string') return section;

  const opened = openWorkspace(context, args.targetFolder as string | undefined);
  if (!opened.ok) return opened.response;
  const workspace = opened.value;

  try {
    const file = findSectionFile(workspace, section);
    const content = file && await readSection(file.path);
    if (!file || content === undefined) {
      return {
        success: false,
        message: `Section file not found: ${section}. Expected ${section}.adoc or ${section}.md in ${workspace.sectionsDir}. Run arc42-status to see which sections exist, or create this section with update-section.`
      };
    }

    const { language } = workspace.config;
    const { title } = templateProvider.getSectionMetadata(section, language);
    const info = await stat(file.path);
    const warnings = sectionWarnings(workspace, section, file);
    return {
      success: true,
      message: `Section ${title} retrieved successfully`,
      data: {
        section,
        title,
        language,
        format: file.format,
        revision: revisionOf(content),
        content,
        metadata: {
          path: file.path,
          lastModified: info.mtime.toISOString(),
          wordCount: countWords(content),
          size: info.size
        },
        ...(warnings.length > 0 && { warnings })
      },
      nextSteps: ['Change parts with edit-section, or rewrite the section with update-section and this revision']
    };
  } catch (error: unknown) {
    return { success: false, message: `Failed to retrieve section: ${getErrorMessage(error)}` };
  }
}
