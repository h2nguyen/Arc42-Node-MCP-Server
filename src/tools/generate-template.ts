import { z } from 'zod';
import { getGuidanceSource, getSectionGuidance } from '../templates/arc42-help/index.js';
import { getSectionMetadata, getTemplateForFormat, normalizeOutputFormatCode } from '../templates/index.js';
import { getErrorMessage, type ToolContext, type ToolResponse } from '../types.js';
import { resolveDefaults } from '../workspace.js';
import {
  formatSchema,
  languageSchema,
  requireSection,
  responseSchema,
  sectionSchema,
  targetFolderSchema
} from './schemas.js';
import { resolveLanguage } from './language.js';

export const generateTemplateInputSchema = {
  section: sectionSchema.describe('The section to get the template for'),
  include: z.enum(['all', 'template', 'guidance']).optional().default('all').describe(
    '"template" is the structure to fill in, "guidance" the official arc42 help: what belongs into the section, why, and in which form'
  ),
  language: languageSchema.optional().describe('Default: the language of the workspace, otherwise EN'),
  format: formatSchema.optional().describe('Default: the format of the workspace, otherwise asciidoc'),
  targetFolder: targetFolderSchema
};

export const generateTemplateDescription = `Generate a template for an arc42 section, together with the official arc42 guidance on what belongs into it.

Call it before you write a section for the first time. Language and format follow the workspace. Replace every [placeholder] and every example value with facts about the system, and remove parts that do not apply. This tool does not write files.`;

export const generateTemplateOutputSchema = responseSchema({
  section: sectionSchema,
  title: z.string(),
  language: z.string(),
  format: z.enum(['markdown', 'asciidoc']),
  template: z.string().optional(),
  guidance: z.string().optional(),
  guidanceSource: z.string().optional()
});

export async function generateTemplateHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  const section = requireSection(args.section);
  if (typeof section !== 'string') return section;
  const include = args.include ?? 'all';

  const defaults = resolveDefaults(context, args.targetFolder as string | undefined);
  if (!defaults.ok) return defaults.response;
  const language = resolveLanguage(args.language, defaults.value.language);
  if (typeof language !== 'string') return language;
  const format = normalizeOutputFormatCode(String(args.format ?? '')) ?? defaults.value.format;

  try {
    const { title } = getSectionMetadata(section, language);
    return {
      success: true,
      message: `Template for ${title} generated (language: ${language}, format: ${format})`,
      data: {
        section,
        title,
        language,
        format,
        ...(include !== 'guidance' && { template: getTemplateForFormat(section, language, format) }),
        ...(include !== 'template' && {
          guidance: await getSectionGuidance(section, language),
          guidanceSource: getGuidanceSource(language)
        })
      },
      nextSteps: [
        section === '09_architecture_decisions'
          ? 'Record each decision with add-decision'
          : 'Collect the facts from the code base and the user, then save the section with update-section'
      ]
    };
  } catch (error: unknown) {
    return { success: false, message: `Failed to generate template: ${getErrorMessage(error)}` };
  }
}
