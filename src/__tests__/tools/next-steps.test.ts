/**
 * Tests for the next steps that the writing tools and arc42-status return
 */

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PRACTICAL_GUIDANCE } from '../../templates/practical-guidance.js';
import type { OutputFormatCode } from '../../templates/formats/index.js';
import { getTemplateForFormat } from '../../templates/index.js';
import { WRITING_ORDER } from '../../templates/writing-order.js';
import { addDecisionHandler } from '../../tools/add-decision.js';
import { arc42InitHandler } from '../../tools/arc42-init.js';
import { arc42StatusHandler } from '../../tools/arc42-status.js';
import { editSectionHandler } from '../../tools/edit-section.js';
import { updateSectionHandler } from '../../tools/update-section.js';
import { ARC42_SECTIONS, type Arc42Section, type ToolContext, type ToolResponse } from '../../types.js';
import { createTestContext } from '../fixtures/test-helpers.js';

const OPEN_POINTS = 'Complete the open points with edit-section, or ask the user for the missing facts';
const REVIEW_ANYWAY = 'If the documentation is complete without it, review it with arc42-check';
const REVIEW = 'All sections are written: review the documentation with arc42-check';
/** The agent reads the next steps after every write, so they have to stay short. */
const MAX_LENGTH = 700;

const PARTS: Partial<Record<Arc42Section, string[]>> = {
  '01_introduction_and_goals': ['Requirements Overview', 'Quality Goals', 'Stakeholders'],
  '03_context_and_scope': ['Business Context', 'Technical Context'],
  '10_quality_requirements': ['Quality Scenarios']
};

describe.each([
  { format: 'asciidoc', extension: 'adoc', mark: '=' },
  { format: 'markdown', extension: 'md', mark: '#' }
])('next steps in $format', ({ format, extension, mark }) => {
  let context: ToolContext;
  let cleanup: () => void;

  beforeEach(async () => {
    ({ context, cleanup } = createTestContext());
    await arc42InitHandler({ projectName: 'Shop', format }, context);
  });

  afterEach(() => cleanup());

  const pathOf = (section: Arc42Section) => join(context.workspaceRoot, 'sections', `${section}.${extension}`);
  const contentOf = (section: Arc42Section) =>
    [`${mark} Title`, 'Own text about the shop.', ...(PARTS[section] ?? []).map(part => `${mark}${mark} ${part}\n\nFacts.`)]
      .join('\n\n');
  const update = (section: Arc42Section, content = contentOf(section)) =>
    updateSectionHandler({ section, content }, context);
  const writeAllExcept = (...except: Arc42Section[]) => {
    for (const section of ARC42_SECTIONS) {
      if (!except.includes(section)) writeFileSync(pathOf(section), contentOf(section));
    }
  };
  const compared = (result: ToolResponse) =>
    result.nextSteps!.map(step => step.match(/ompare with (\d\d_\w+): \S/)?.[1]).filter(Boolean);

  it('follow the recommended order to the end, with the reason for each section', async () => {
    for (const [index, { section }] of WRITING_ORDER.entries()) {
      const result = await update(section);
      expect(result.data.state, section).toBe('written');

      const next = WRITING_ORDER[index + 1];
      const last = next ? [`Next unfinished section: ${next.section} (empty). ${next.why}`, REVIEW_ANYWAY] : [REVIEW];
      expect(result.nextSteps!.slice(-last.length)).toEqual(last);
      expect((await arc42StatusHandler({}, context)).nextSteps).toEqual(last);
    }
  });

  it('name exactly the related sections with own content, and what to compare', async () => {
    expect(compared(await update('04_solution_strategy'))).toEqual([]);

    await update('01_introduction_and_goals');
    await update('08_concepts', `${mark} Concepts\n\nSessions are stored in Redis. TODO: cost\n`);
    await update('02_architecture_constraints', getTemplateForFormat('02_architecture_constraints', 'EN', format as OutputFormatCode));
    const result = await update('04_solution_strategy');

    expect(result.nextSteps).toEqual([
      'Compare with 01_introduction_and_goals: Its quality goals are the reason for the strategy',
      'Compare with 08_concepts: It explains in detail how an approach works',
      expect.stringMatching(/^Next unfinished section: 03_context_and_scope \(empty\)\. /),
      REVIEW_ANYWAY
    ]);
  });

  it('start with the open points of the section, and do not recommend the section itself', async () => {
    await update('01_introduction_and_goals');

    const result = await update('03_context_and_scope', `${mark} Context\n\nThe shop uses a payment provider. TODO\n`);

    expect(result.data.state).toBe('in-progress');
    expect(result.nextSteps).toEqual([
      OPEN_POINTS,
      expect.stringMatching(/^Compare with 01_introduction_and_goals: /),
      expect.stringMatching(/^Next unfinished section: 04_solution_strategy /),
      REVIEW_ANYWAY
    ]);
  });

  it('do not call the documentation complete while the section has open points', async () => {
    writeAllExcept('12_glossary');

    const result = await update('12_glossary', `${mark} Glossary\n\nCart: TODO\n`);

    expect(result.nextSteps).toEqual([OPEN_POINTS, expect.stringMatching(/^Compare with 08_concepts: /)]);
  });

  it('ask for content if the section has none, and compare nothing', async () => {
    writeAllExcept('04_solution_strategy', '12_glossary');

    const result = await update('04_solution_strategy', `${mark} Solution Strategy\n`);

    expect(result.data.state).toBe('empty');
    expect(result.nextSteps).toEqual([
      expect.stringContaining('no content of its own'),
      expect.stringMatching(/^Next unfinished section: 12_glossary /),
      REVIEW_ANYWAY
    ]);
  });

  it('leave it open whether an edit changed facts', async () => {
    await update('01_introduction_and_goals');
    await update('04_solution_strategy');

    const result = await editSectionHandler(
      { section: '04_solution_strategy', edits: [{ oldText: 'the shop', newText: 'the web shop' }] }, context
    );

    expect(result.nextSteps).toEqual([
      'If the facts changed, compare with 01_introduction_and_goals: Its quality goals are the reason for the strategy',
      expect.stringMatching(/^Next unfinished section: 03_context_and_scope /),
      REVIEW_ANYWAY
    ]);
  });

  it('send a new decision to the strategy and the building blocks', async () => {
    writeAllExcept('09_architecture_decisions');

    const result = await addDecisionHandler({
      title: 'Use PostgreSQL', context: 'Orders', decision: 'PostgreSQL', positiveConsequences: ['Transactions']
    }, context);

    expect(compared(result)).toEqual(expect.arrayContaining(['04_solution_strategy', '05_building_block_view']));
    expect(result.nextSteps!.at(-1)).toBe(REVIEW);
  });

  it('are short, also when everything is written', async () => {
    writeAllExcept();
    for (const section of ARC42_SECTIONS) {
      const result = await editSectionHandler(
        { section, edits: [{ oldText: 'the shop', newText: 'the web shop' }] }, context
      );
      expect(compared(result)).toEqual(PRACTICAL_GUIDANCE[section].relatedSections.map(related => related.section));
      expect(JSON.stringify(result.nextSteps).length, section).toBeLessThanOrEqual(MAX_LENGTH);
    }
  });

  it('do not turn a finished write into an error if another section cannot be read', async () => {
    rmSync(pathOf('06_runtime_view'), { force: true });
    mkdirSync(pathOf('06_runtime_view'));

    const result = await update('04_solution_strategy');

    expect(result.success).toBe(true);
    expect(readFileSync(pathOf('04_solution_strategy'), 'utf-8')).toBe(contentOf('04_solution_strategy'));
    expect(existsSync(pathOf('06_runtime_view'))).toBe(true);
    expect(result.nextSteps!.length).toBeGreaterThan(0);
  });
});
