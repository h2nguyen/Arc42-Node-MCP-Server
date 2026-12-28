/**
 * Data-safety tests: concurrent writes, foreign edits, and re-initialization
 * must never lose content that somebody wrote.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  chmodSync, existsSync, linkSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync, utimesSync, writeFileSync
} from 'fs';
import { join } from 'path';
import { addDecisionHandler } from '../../tools/add-decision.js';
import { arc42InitHandler } from '../../tools/arc42-init.js';
import { arc42StatusHandler } from '../../tools/arc42-status.js';
import { editSectionHandler } from '../../tools/edit-section.js';
import { generateTemplateHandler } from '../../tools/generate-template.js';
import { getSectionHandler } from '../../tools/get-section.js';
import { updateSectionHandler } from '../../tools/update-section.js';
import { createTestContext } from '../fixtures/test-helpers.js';
import type { ToolContext } from '../../types.js';

const ADRS = '09_architecture_decisions';
const GOALS = '01_introduction_and_goals';

describe('data safety', () => {
  let context: ToolContext;
  let cleanup: () => void;
  const sectionPath = (section: string, ext = '.md') =>
    join(context.workspaceRoot, 'sections', `${section}${ext}`);

  beforeEach(async () => {
    ({ context, cleanup } = createTestContext());
    await arc42InitHandler({ projectName: 'Safety', format: 'markdown' }, context);
  });

  afterEach(() => cleanup());

  describe('concurrent writes', () => {
    it('keeps every entry when 20 appends run in parallel', async () => {
      const results = await Promise.all(
        Array.from({ length: 20 }, (_, i) =>
          updateSectionHandler({ section: ADRS, mode: 'append', content: `## ADR-${i + 1}: decision` }, context)
        )
      );
      expect(results.every(r => r.success)).toBe(true);
      const entries = readFileSync(sectionPath(ADRS), 'utf-8').match(/^## ADR-\d+/gm) ?? [];
      expect(new Set(entries).size).toBe(20);
    });

    it('takes over a lock left behind by a crashed process', async () => {
      const lock = join(context.workspaceRoot, 'sections', `.${ADRS}.lock`);
      writeFileSync(lock, 'crashed');
      const longAgo = new Date(Date.now() - 60_000);
      utimesSync(lock, longAgo, longAgo);
      const result = await updateSectionHandler({ section: ADRS, mode: 'append', content: '## ADR-1: x' }, context);
      expect(result.success).toBe(true);
      expect(existsSync(lock)).toBe(false);
    });

    it('does not take over the lock of a process that is still writing', async () => {
      const lock = join(context.workspaceRoot, 'sections', `.${ADRS}.lock`);
      writeFileSync(lock, 'another process');
      const before = readFileSync(sectionPath(ADRS), 'utf-8');

      const pending = updateSectionHandler({ section: ADRS, mode: 'append', content: '## ADR-1: x' }, context);
      await new Promise(resolve => setTimeout(resolve, 300));

      expect(readFileSync(lock, 'utf-8')).toBe('another process');
      expect(readFileSync(sectionPath(ADRS), 'utf-8')).toBe(before);
      rmSync(lock);
      expect((await pending).success).toBe(true);
    });

    it('keeps every change when edits of one section run in parallel', async () => {
      const names = Array.from({ length: 10 }, (_, i) => `item-${i}.`);
      writeFileSync(sectionPath(ADRS), names.join('\n\n'));

      await Promise.all(names.map(name =>
        editSectionHandler({ section: ADRS, edits: [{ oldText: name, newText: `done-${name}` }] }, context)));

      expect(readFileSync(sectionPath(ADRS), 'utf-8').match(/done-/g)).toHaveLength(10);
    });

    it('uses the language that a waiting call finds when its turn comes', async () => {
      const lock = join(context.workspaceRoot, 'sections', `.${ADRS}.lock`);
      const config = join(context.workspaceRoot, 'config.yaml');
      writeFileSync(lock, 'arc42-init in another process');

      const pending = addDecisionHandler(
        { title: 'X', context: 'k', decision: 'd', positiveConsequences: ['p'] }, context);
      await new Promise(resolve => setTimeout(resolve, 100));
      writeFileSync(config, readFileSync(config, 'utf-8').replace('language: EN', 'language: DE'));
      rmSync(lock);

      expect((await pending).success).toBe(true);
      expect(readFileSync(sectionPath(ADRS), 'utf-8')).toContain('### Kontext');
    });

    it('replaces the file in one step, so readers never see half of it', async () => {
      const oldVersion = join(context.projectPath, 'old-version');
      linkSync(sectionPath(GOALS), oldVersion);
      const before = readFileSync(oldVersion, 'utf-8');

      await updateSectionHandler({ section: GOALS, content: '# Goals\n\nNew.' }, context);

      expect(readFileSync(oldVersion, 'utf-8')).toBe(before);
    });

    it('leaves no lock or temporary files behind', async () => {
      await updateSectionHandler({ section: ADRS, mode: 'append', content: '## ADR-1: x' }, context);
      const leftovers = readdirSync(join(context.workspaceRoot, 'sections')).filter(f => f.startsWith('.'));
      expect(leftovers).toEqual([]);
    });
  });

  describe('foreign edits', () => {
    it('refuses a replace when the section changed since it was read', async () => {
      await updateSectionHandler({ section: GOALS, content: '# Goals\n\nFirst version.' }, context);
      const read = await getSectionHandler({ section: GOALS }, context);
      const humanVersion = '# Goals\n\nFirst version.\n\nHuman addition.';
      writeFileSync(sectionPath(GOALS), humanVersion);

      const result = await updateSectionHandler(
        { section: GOALS, content: '# Goals\n\nAgent version.', expectedRevision: read.data.revision },
        context
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain('get-section');
      expect(readFileSync(sectionPath(GOALS), 'utf-8')).toBe(humanVersion);
    });

    it('accepts a replace with the current revision and returns the next one', async () => {
      const read = await getSectionHandler({ section: GOALS }, context);
      const first = await updateSectionHandler(
        { section: GOALS, content: '# Goals\n\nOne.', expectedRevision: read.data.revision },
        context
      );
      expect(first.success).toBe(true);
      const second = await updateSectionHandler(
        { section: GOALS, content: '# Goals\n\nTwo.', expectedRevision: first.data.revision },
        context
      );
      expect(second.success).toBe(true);
      expect(readFileSync(sectionPath(GOALS), 'utf-8')).toContain('Two.');
    });

    it('keeps a backup when written content is replaced without a revision', async () => {
      const authored = '# Goals\n\nCarefully written by a human.';
      writeFileSync(sectionPath(GOALS), authored);
      const result = await updateSectionHandler({ section: GOALS, content: '# Goals\n\nShort.' }, context);
      expect(result.success).toBe(true);
      expect(result.data.backupPath).toBeDefined();
      expect(readFileSync(result.data.backupPath, 'utf-8')).toBe(authored);
    });

    it.each([
      ['headings', '## ADR-1: Use PostgreSQL\n\n## ADR-2: Use Go'],
      ['a comment', '# Goals\n\n<!-- Interview with ops: p95 below 200 ms -->'],
      ['text behind a comment', '# Goals\n\n<!-- note --> The system must handle 500 orders per second.'],
      ['text behind a comment of several lines', '# Goals\n\n<!-- note\nmore --> The system must handle 500 orders.']
    ])('keeps a backup when the section contains only %s', async (_, authored) => {
      writeFileSync(sectionPath(GOALS), authored);

      const result = await updateSectionHandler({ section: GOALS, content: '# Goals\n\nShort.' }, context);

      expect(result.data.backupPath).toBeDefined();
      expect(readFileSync(result.data.backupPath, 'utf-8')).toBe(authored);
    });

    it('does not call a section empty when text follows a comment', async () => {
      writeFileSync(sectionPath('12_glossary'), '# Glossary\n\n<!-- note --> Order: a confirmed cart.');

      const status = await arc42StatusHandler({}, context);

      expect(status.data.sections['12_glossary'].state).toBe('written');
    });

    it('keeps the first backup however often the section is replaced', async () => {
      writeFileSync(sectionPath(GOALS), '# Goals\n\nWritten by a person.');
      const first = await updateSectionHandler({ section: GOALS, content: '# Goals\n\nVersion 0.' }, context);
      for (let i = 1; i <= 12; i++) {
        await updateSectionHandler({ section: GOALS, content: `# Goals\n\nVersion ${i}.` }, context);
      }

      expect(readFileSync(first.data.backupPath, 'utf-8')).toContain('Written by a person.');
    });

    it('checks the revision for append as well', async () => {
      const read = await getSectionHandler({ section: GOALS }, context);
      writeFileSync(sectionPath(GOALS), '# Goals\n\nHuman version.');

      const result = await updateSectionHandler(
        { section: GOALS, mode: 'append', content: 'More.', expectedRevision: read.data.revision }, context);

      expect(result.success).toBe(false);
      expect(readFileSync(sectionPath(GOALS), 'utf-8')).toBe('# Goals\n\nHuman version.');
    });

    it('keeps headings and notes in a template when a decision is added', async () => {
      const template = (await generateTemplateHandler({ section: ADRS, include: 'template' }, context)).data.template;
      const own = template.replace(/^(#+) ADR-001: .*$/m, '$1 ADR-001: Use PostgreSQL for orders\n\n<!-- agreed on Monday -->');
      expect(own).not.toBe(template);
      writeFileSync(sectionPath(ADRS), own);

      const result = await addDecisionHandler(
        { title: 'Use Go', context: 'k', decision: 'd', positiveConsequences: ['p'] }, context);

      const content = readFileSync(sectionPath(ADRS), 'utf-8');
      expect(result.success).toBe(true);
      expect(content).toContain('ADR-001: Use PostgreSQL for orders');
      expect(content).toContain('agreed on Monday');
      expect(content).toContain('Use Go');
    });

    it.each([
      ['edit-section', () => editSectionHandler({ section: GOALS, edits: [{ oldText: 'Alle', newText: 'Viele' }] }, context)],
      ['update-section append', () => updateSectionHandler({ section: GOALS, mode: 'append', content: 'x' }, context)],
      ['update-section replace', () => updateSectionHandler({ section: GOALS, content: 'x' }, context)]
    ])('%s refuses a file that is not UTF-8 instead of damaging it', async (_, write) => {
      const latin1 = Buffer.from('# Ziele\n\nAlle Größen der Aufträge.', 'latin1');
      writeFileSync(sectionPath(GOALS), latin1);

      const result = await write();

      expect(result.success).toBe(false);
      expect(result.message).toContain('UTF-8');
      expect(readFileSync(sectionPath(GOALS)).equals(latin1)).toBe(true);
    });

    it.skipIf(process.getuid?.() === 0)('does not overwrite a read-only file', async () => {
      writeFileSync(sectionPath(GOALS), '# Goals\n\nApproved.');
      chmodSync(sectionPath(GOALS), 0o444);

      const result = await updateSectionHandler({ section: GOALS, content: '# Goals\n\nx' }, context);

      expect(result.success).toBe(false);
      expect(readFileSync(sectionPath(GOALS), 'utf-8')).toContain('Approved.');
      expect(existsSync(join(context.workspaceRoot, '.backup'))).toBe(false);

      const reset = await arc42InitHandler({ projectName: 'New', language: 'DE', force: true }, context);
      expect(reset.success).toBe(false);
      expect((await arc42StatusHandler({}, context)).data).toMatchObject({ projectName: 'Safety', language: 'EN' });
      expect(existsSync(join(context.workspaceRoot, '.backup'))).toBe(false);
    });

    it('keeps the write permission of the group', async () => {
      chmodSync(sectionPath(GOALS), 0o664);

      await updateSectionHandler({ section: GOALS, content: '# Goals\n\nx' }, context);

      expect(statSync(sectionPath(GOALS)).mode & 0o777).toBe(0o664);
    });

    it('uses the line endings of the file for appended text', async () => {
      writeFileSync(sectionPath(GOALS), '# Goals\r\n\r\nOne.\r\n');
      await updateSectionHandler({ section: GOALS, mode: 'append', content: 'Two.\n\nThree.' }, context);

      const edit = await editSectionHandler(
        { section: GOALS, edits: [{ oldText: 'Two.\n\nThree.', newText: 'Four.' }] }, context);

      expect(edit.success).toBe(true);
      expect(readFileSync(sectionPath(GOALS), 'utf-8')).toBe('# Goals\r\n\r\nOne.\r\n\r\nFour.');
    });

    it('does not create a backup for an untouched stub', async () => {
      const result = await updateSectionHandler({ section: GOALS, content: '# Goals\n\nShort.' }, context);
      expect(result.data.backupPath).toBeUndefined();
    });

    it('knows the stubs that earlier versions created with other titles', async () => {
      const current = readFileSync(sectionPath('11_technical_risks'), 'utf-8');
      const previous = current.replace('# Risks and Technical Debts\n', '# Risks and Technical Debt\n');
      expect(previous).not.toBe(current);
      writeFileSync(sectionPath('11_technical_risks'), previous);

      const result = await updateSectionHandler({ section: '11_technical_risks', content: '# Risks\n\nNone.' }, context);
      expect(result.data.backupPath).toBeUndefined();
    });
  });

  describe('re-initialization with force', () => {
    it('moves previous content to a backup and leaves no files of the old format', async () => {
      const authored = '# Goals\n\nValuable content.';
      await updateSectionHandler({ section: GOALS, content: authored }, context);

      const result = await arc42InitHandler({ projectName: 'Safety', format: 'asciidoc', force: true }, context);

      expect(result.success).toBe(true);
      const files = readdirSync(join(context.workspaceRoot, 'sections')).filter(f => !f.startsWith('.'));
      expect(files).toHaveLength(12);
      expect(files.every(f => f.endsWith('.adoc'))).toBe(true);
      expect(readFileSync(join(result.data.backupPath, 'sections', `${GOALS}.md`), 'utf-8')).toBe(authored);

      const update = await updateSectionHandler({ section: GOALS, content: '= Goals' }, context);
      expect(update.data.path).toBe(sectionPath(GOALS, '.adoc'));
    });

    it('changes nothing when the new workspace cannot be created', async () => {
      const authored = '# Goals\n\nValuable content.';
      await updateSectionHandler({ section: GOALS, content: authored }, context);
      rmSync(join(context.workspaceRoot, 'images'), { recursive: true });
      writeFileSync(join(context.workspaceRoot, 'images'), 'a file, not a folder');

      const result = await arc42InitHandler({ projectName: 'New', language: 'DE', force: true }, context);

      expect(result.success).toBe(false);
      expect(readFileSync(sectionPath(GOALS), 'utf-8')).toBe(authored);
      expect((await arc42StatusHandler({}, context)).data).toMatchObject({ projectName: 'Safety', language: 'EN' });
    });

    it('replaces a linked section without changing the file behind the link', async () => {
      const shared = join(context.projectPath, 'shared.md');
      writeFileSync(shared, '# Goals\n\nShared by two projects.');
      rmSync(sectionPath(GOALS));
      symlinkSync(shared, sectionPath(GOALS));

      const result = await arc42InitHandler({ projectName: 'Safety', format: 'markdown', force: true }, context);

      expect(readFileSync(shared, 'utf-8')).toContain('Shared by two projects.');
      expect(lstatSync(sectionPath(GOALS)).isSymbolicLink()).toBe(false);
      expect(readFileSync(join(result.data.backupPath, 'sections', `${GOALS}.md`), 'utf-8')).toContain('Shared by two');
    });

    it('does not touch files the server did not create', async () => {
      mkdirSync(join(context.workspaceRoot, 'images'), { recursive: true });
      writeFileSync(join(context.workspaceRoot, 'images', 'context.png'), 'png');
      writeFileSync(join(context.workspaceRoot, 'sections', 'notes.txt'), 'mine');
      await arc42InitHandler({ projectName: 'Safety', format: 'asciidoc', force: true }, context);
      expect(readFileSync(join(context.workspaceRoot, 'images', 'context.png'), 'utf-8')).toBe('png');
      expect(readFileSync(join(context.workspaceRoot, 'sections', 'notes.txt'), 'utf-8')).toBe('mine');
    });
  });

  it.each([
    ['text', '= Goals\n\nWritten by server 2.x into the wrong file.'],
    ['headings', '== ADR-1: Use PostgreSQL\n\n== ADR-2: Use Go'],
    ['a comment', '= Goals\n\n// Interview with ops: p95 below 200 ms']
  ])('reads the file with %s when an older server left both formats behind', async (_, authored) => {
    writeFileSync(sectionPath(GOALS, '.adoc'), authored);

    const result = await getSectionHandler({ section: GOALS }, context);

    expect(result.data.content).toBe(authored);
  });

  it('warns about the second file when both formats have content', async () => {
    writeFileSync(sectionPath(GOALS), '# Goals\n\nMarkdown.');
    writeFileSync(sectionPath(GOALS, '.adoc'), '= Goals\n\nAsciiDoc.');

    const read = await getSectionHandler({ section: GOALS }, context);
    const write = await updateSectionHandler({ section: GOALS, mode: 'append', content: 'More.' }, context);

    expect(read.data.warnings.join()).toContain(sectionPath(GOALS, '.adoc'));
    expect(write.data.warnings.join()).toContain(sectionPath(GOALS, '.adoc'));
  });
});
