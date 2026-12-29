import { z } from 'zod';
import { getErrorMessage, type ToolContext, type ToolResponse } from '../types.js';
import {
  findSectionFile,
  openWorkspace,
  readSectionForWriting,
  withSectionLock,
  writeSection
} from '../workspace.js';
import { nextStepsAfterWrite } from './next-steps.js';
import { requireSection, responseSchema, sectionSchema, targetFolderSchema } from './schemas.js';
import { describeWrite, revisionConflict, writeResultShape } from './update-section.js';

export const editSectionInputSchema = {
  section: sectionSchema.describe('The section to edit'),
  edits: z.array(z.object({
    oldText: z.string().min(1).describe('Exact text to replace, including line breaks. It must occur exactly once.'),
    newText: z.string().describe('The text to put in its place. Empty deletes oldText.')
  })).min(1).describe('Replacements, applied in this order'),
  expectedRevision: z.string().optional().describe(
    'The revision get-section returned. With it, the edit fails if somebody changed the section in the meantime. Without it, oldText still has to match.'
  ),
  targetFolder: targetFolderSchema
};

export const editSectionDescription = `Edit parts of an arc42 section by replacing exact text, without sending the whole section again.

Use it to correct a statement, fill in a placeholder, or change a table row. Read the section with get-section first and copy oldText from its content. Either all edits are applied or none.`;

export const editSectionOutputSchema = responseSchema({ ...writeResultShape, editsApplied: z.number() });

function countOccurrences(content: string, text: string): number {
  let count = 0;
  for (let at = content.indexOf(text); at >= 0; at = content.indexOf(text, at + 1)) count++;
  return count;
}

export async function editSectionHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  const section = requireSection(args.section);
  if (typeof section !== 'string') return section;
  const edits = args.edits as Array<{ oldText: string; newText: string }> | undefined;
  if (!Array.isArray(edits) || edits.length === 0) {
    return { success: false, message: 'The edits parameter is required.' };
  }

  const opened = openWorkspace(context, args.targetFolder as string | undefined);
  if (!opened.ok) return opened.response;

  try {
    return await withSectionLock(opened.value, section, async workspace => {
      const file = findSectionFile(workspace, section);
      const existing = file && await readSectionForWriting(file.path);
      if (!file || existing === undefined) {
        return { success: false, message: `Section ${section} does not exist yet. Create it with update-section.` };
      }

      const conflict = revisionConflict(section, args.expectedRevision as string | undefined, existing);
      if (conflict) return conflict;

      const lineBreak = existing.includes('\r\n') ? '\r\n' : '\n';
      let content = existing;
      for (const [index, edit] of edits.entries()) {
        const oldText = content.includes(edit.oldText) ? edit.oldText : edit.oldText.replace(/\r?\n/g, lineBreak);
        const occurrences = countOccurrences(content, oldText);
        if (occurrences !== 1) {
          const reason = occurrences === 0
            ? 'was not found. Read the section with get-section and copy the text exactly'
            : `occurs ${occurrences} times. Include more of the surrounding text`;
          return {
            success: false,
            message: `Nothing was changed: oldText of edit ${index + 1} ${reason}.`
          };
        }
        const start = content.indexOf(oldText);
        content = content.slice(0, start) + edit.newText.replace(/\r?\n/g, lineBreak) + content.slice(start + oldText.length);
      }
      await writeSection(workspace, section, file.path, content);

      const result = await describeWrite(workspace, section, file, content);
      return {
        success: true,
        message: `Section ${section} edited successfully (${edits.length} ${edits.length === 1 ? 'edit' : 'edits'})`,
        data: { ...result, editsApplied: edits.length },
        // Many edits only change the wording.
        nextSteps: await nextStepsAfterWrite(workspace, result, 'If the facts changed, compare with')
      };
    });
  } catch (error: unknown) {
    return { success: false, message: `Failed to edit section: ${getErrorMessage(error)}` };
  }
}
