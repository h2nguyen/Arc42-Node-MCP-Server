import { mkdir } from 'fs/promises';
import { z } from 'zod';
import { parseDecisions } from '../decisions.js';
import { analyzeSection } from '../section-reference.js';
import { ADR_LABELS, ADR_STATUSES, type AdrStatus } from '../templates/adr-labels.js';
import { outputFormatFactory, templateProvider, type OutputFormatCode } from '../templates/index.js';
import type { LanguageCode } from '../templates/locales/index.js';
import { getErrorMessage, type ToolContext, type ToolResponse } from '../types.js';
import {
  openWorkspace,
  readSectionForWriting,
  sectionFileForWriting,
  withSectionLock,
  writeSection
} from '../workspace.js';
import { nextStepsAfterWrite } from './next-steps.js';
import { responseSchema, targetFolderSchema } from './schemas.js';
import { describeWrite, writeResultShape } from './update-section.js';

const SECTION = '09_architecture_decisions';

export const addDecisionInputSchema = {
  title: z.string().min(1).describe('Short title that names the decision, e.g. "Use PostgreSQL for order data"'),
  context: z.string().min(1).describe('The problem, the forces, and the quality goals that make a decision necessary'),
  decision: z.string().min(1).describe('What was decided, and why'),
  positiveConsequences: z.array(z.string()).optional().describe('What becomes easier or better'),
  negativeConsequences: z.array(z.string()).optional().describe('What becomes harder, which risks or debts arise'),
  alternatives: z.array(z.object({
    name: z.string(),
    reason: z.string().describe('Why it was not chosen')
  })).optional().describe('Options that were considered and rejected'),
  status: z.enum(ADR_STATUSES).optional().default('proposed').describe(
    'Use "accepted" only if the user or the project has made the decision'
  ),
  targetFolder: targetFolderSchema
};

export const addDecisionDescription = `Add an architecture decision record (ADR) to section 9. The server assigns the next number and writes the headings in the language and format of the workspace.

Use it instead of update-section for every new decision. Text parameters may contain markup in the format of the workspace, but no headings. Do not invent reasons, consequences, or alternatives: ask the user for what you do not know.`;

export const addDecisionOutputSchema = responseSchema({
  ...writeResultShape,
  id: z.string(),
  number: z.number()
});

interface Decision {
  title: string;
  context: string;
  decision: string;
  positiveConsequences: string[];
  negativeConsequences: string[];
  alternatives: Array<{ name: string; reason: string }>;
  status: AdrStatus;
}

function renderDecision(
  id: string,
  input: Decision,
  level: number,
  language: LanguageCode,
  format: OutputFormatCode
): string {
  const markup = outputFormatFactory.create(format);
  const text = ADR_LABELS[language];
  const date = new Date().toISOString().slice(0, 10);
  const consequences = [
    ...(input.positiveConsequences.length > 0
      ? [markup.formatBold(`${text.positive}:`), markup.formatUnorderedList(input.positiveConsequences)]
      : []),
    ...(input.negativeConsequences.length > 0
      ? [markup.formatBold(`${text.negative}:`), markup.formatUnorderedList(input.negativeConsequences)]
      : [])
  ];
  return [
    markup.formatHeading(`${id}: ${input.title.trim().replace(/\s+/g, ' ')}`, level),
    markup.formatHeading(text.status, level + 1),
    `${text.statuses[input.status]} (${text.date}: ${date})`,
    markup.formatHeading(text.context, level + 1),
    input.context.trim(),
    markup.formatHeading(text.decision, level + 1),
    input.decision.trim(),
    markup.formatHeading(text.consequences, level + 1),
    ...consequences,
    ...(input.alternatives.length > 0
      ? [
          markup.formatHeading(text.alternatives, level + 1),
          markup.formatUnorderedList(input.alternatives.map(({ name, reason }) => `${markup.formatBold(name)}: ${reason}`))
        ]
      : [])
  ].join('\n\n') + '\n';
}

export async function addDecisionHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  const input = {
    status: 'proposed',
    ...args,
    positiveConsequences: args.positiveConsequences ?? [],
    negativeConsequences: args.negativeConsequences ?? [],
    alternatives: args.alternatives ?? []
  } as unknown as Decision;
  const empty = (['title', 'context', 'decision'] as const).filter(name => !input[name]?.trim());
  if (empty.length > 0) {
    return { success: false, message: `These parameters are required: ${empty.join(', ')}` };
  }
  if (input.positiveConsequences.length + input.negativeConsequences.length === 0) {
    return {
      success: false,
      message: 'A decision needs at least one consequence in positiveConsequences or negativeConsequences. Ask the user if you do not know any.'
    };
  }

  const opened = openWorkspace(context, args.targetFolder as string | undefined);
  if (!opened.ok) return opened.response;

  try {
    await mkdir(opened.value.sectionsDir, { recursive: true });
    return await withSectionLock(opened.value, SECTION, async workspace => {
      const { language } = workspace.config;
      const file = sectionFileForWriting(workspace, SECTION);
      const existing = await readSectionForWriting(file.path) ?? '';
      const { untouched } = await analyzeSection(existing, SECTION, file.format, language);

      const recorded = parseDecisions(existing, file.format);
      const number = Math.max(0, ...recorded.map(record => record.number)) + 1;
      const last = recorded.at(-1);
      const id = `ADR-${String(number).padStart(last?.digits.length ?? 3, '0')}`;
      const record = renderDecision(id, input, last?.level ?? 2, language, file.format);

      let content: string;
      if (untouched) {
        // The examples of an untouched template would only stand in the way.
        const title = templateProvider.getSectionMetadata(SECTION, language).title;
        content = `${outputFormatFactory.create(file.format).formatHeading(title, 1)}\n\n${record}`;
      } else {
        // Behind the last record, because other parts may follow the decisions.
        const lines = existing.split(/\r?\n/);
        const end = last ? last.endLine - 1 : lines.length;
        const after = lines.slice(end).join('\n').trim();
        content = `${lines.slice(0, end).join('\n').trimEnd()}\n\n${record}${after && `\n${after}\n`}`;
      }
      if (existing.includes('\r\n')) content = content.replace(/\r?\n/g, '\r\n');
      await writeSection(workspace, SECTION, file.path, content);

      const result = await describeWrite(workspace, SECTION, file, content);
      return {
        success: true,
        message: `${id} added to section ${SECTION}`,
        data: { ...result, id, number },
        nextSteps: await nextStepsAfterWrite(workspace, result)
      };
    });
  } catch (error: unknown) {
    return { success: false, message: `Failed to add the decision: ${getErrorMessage(error)}` };
  }
}
