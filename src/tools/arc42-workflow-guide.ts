import { z } from 'zod';
import { getWorkflowGuideForFormat, normalizeOutputFormatCode } from '../templates/index.js';
import { WRITING_ORDER } from '../templates/writing-order.js';
import type { ToolContext, ToolResponse } from '../types.js';
import { isInitialized, locateWorkspace, readConfig } from '../workspace.js';
import { resolveLanguage } from './language.js';
import { formatSchema, languageSchema, responseSchema, sectionSchema, targetFolderSchema } from './schemas.js';

export const arc42WorkflowGuideInputSchema = {
  language: languageSchema.optional().describe('Default: the language of the workspace, otherwise EN'),
  format: formatSchema.optional().describe('Default: the format of the workspace, otherwise asciidoc'),
  targetFolder: targetFolderSchema
};

export const arc42WorkflowGuideDescription = `Get the arc42 architecture documentation workflow guide: an overview of the 12 sections, best practices, and in writingOrder the recommended order to write the sections in, with reasons.

Read it once when you start a documentation effort and do not know arc42 yet. For what belongs into a single section use generate-template.`;

export const arc42WorkflowGuideOutputSchema = responseSchema({
  guide: z.string(),
  writingOrder: z.array(z.object({ section: sectionSchema, why: z.string() })),
  language: z.string(),
  format: z.enum(['markdown', 'asciidoc']),
  workspaceRoot: z.string(),
  initialized: z.boolean()
});

export async function arc42WorkflowGuideHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  const located = locateWorkspace(context, args.targetFolder as string | undefined);
  if (!located.ok) return located.response;
  const { root } = located.value;
  const defaults = readConfig(root);
  const language = resolveLanguage(args.language, defaults.language);
  if (typeof language !== 'string') return language;
  const format = normalizeOutputFormatCode(String(args.format ?? '')) ?? defaults.format;
  const initialized = isInitialized(root);

  return {
    success: true,
    message: `arc42 workflow guide loaded successfully (language: ${language}, format: ${format})`,
    data: {
      guide: getWorkflowGuideForFormat(language, format),
      writingOrder: [...WRITING_ORDER],
      language,
      format,
      workspaceRoot: root,
      initialized
    },
    nextSteps: [
      initialized
        ? 'A workspace exists already: see its state with arc42-status'
        : 'If the project has arc42 documentation in an unusual folder, pass that folder as targetFolder. Otherwise agree on language and format with the user, then create the workspace with arc42-init'
    ]
  };
}
