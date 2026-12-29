/**
 * Tests for edit-section tool
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { editSectionHandler } from '../../tools/edit-section.js';
import { getSectionHandler } from '../../tools/get-section.js';
import type { ToolContext } from '../../types.js';
import { createInitializedWorkspace, createTestContext } from '../fixtures/test-helpers.js';

const SECTION = '04_solution_strategy';
const CONTENT = '# Solution Strategy\n\nWe use Redis.\n\nRedis stores sessions.\n\nTODO: cost\n';

describe('edit-section', () => {
  let context: ToolContext;
  let cleanup: () => void;
  let path: string;

  beforeEach(() => {
    ({ context, cleanup } = createInitializedWorkspace());
    path = join(context.workspaceRoot, 'sections', `${SECTION}.md`);
    writeFileSync(path, CONTENT);
  });

  afterEach(() => cleanup());

  const edit = (edits: unknown, section: string = SECTION) => editSectionHandler({ section, edits }, context);

  it('replaces only the given text and reports the new state', async () => {
    const result = await edit([
      { oldText: 'We use Redis.', newText: 'We use Valkey.' },
      { oldText: 'TODO: cost', newText: 'It costs 20 EUR a month.' }
    ]);

    expect(result.success).toBe(true);
    expect(result.data).toMatchObject({ editsApplied: 2, state: 'written', format: 'markdown' });
    expect(readFileSync(path, 'utf-8')).toBe(
      '# Solution Strategy\n\nWe use Valkey.\n\nRedis stores sessions.\n\nIt costs 20 EUR a month.\n'
    );
  });

  it('names what is still open', async () => {
    const result = await edit([{ oldText: 'We use Redis.', newText: 'We use Valkey.' }]);

    expect(result.data.openPlaceholders).toEqual(['line 7: TODO']);
    expect(result.data.state).toBe('in-progress');
  });

  it('notices ambiguous text when the matches overlap', async () => {
    writeFileSync(path, '| yes | yes |\n');

    const result = await edit([{ oldText: '| yes |', newText: '| no |' }]);

    expect(result.message).toContain('occurs 2 times');
    expect(readFileSync(path, 'utf-8')).toBe('| yes | yes |\n');
  });

  it('inserts replacement patterns such as $& literally', async () => {
    await edit([{ oldText: 'We use Redis.', newText: 'Price: $& or $1' }]);

    expect(readFileSync(path, 'utf-8')).toContain('Price: $& or $1');
  });

  it.each([
    ['is not found', 'We use Memcached.', 'was not found'],
    ['is ambiguous', 'Redis', 'occurs 2 times']
  ])('changes nothing when a later oldText %s', async (_, oldText, message) => {
    const result = await edit([{ oldText: 'TODO: cost', newText: 'x' }, { oldText, newText: 'y' }]);

    expect(result.success).toBe(false);
    expect(result.message).toContain('Nothing was changed');
    expect(result.message).toContain('edit 2');
    expect(result.message).toContain(message);
    expect(readFileSync(path, 'utf-8')).toBe(CONTENT);
  });

  it('refuses to edit a section that changed since the agent read it', async () => {
    const { revision } = (await getSectionHandler({ section: SECTION }, context)).data;
    const args = { section: SECTION, edits: [{ oldText: 'We use Redis.', newText: 'We use Valkey.' }], expectedRevision: revision };
    const changed = `${CONTENT}\nWritten by somebody else.\n`;
    writeFileSync(path, changed);

    const refused = await editSectionHandler(args, context);

    expect(refused.success).toBe(false);
    expect(refused.message).toContain('changed since you read it');
    expect(readFileSync(path, 'utf-8')).toBe(changed);

    writeFileSync(path, CONTENT);
    expect((await editSectionHandler(args, context)).success).toBe(true);
  });

  it('matches text across line breaks in files with CRLF and keeps them', async () => {
    writeFileSync(path, CONTENT.replace(/\n/g, '\r\n'));

    const result = await edit([{ oldText: 'We use Redis.\n\nRedis stores', newText: 'We use Valkey.\n\nIt stores' }]);

    expect(result.success).toBe(true);
    expect(readFileSync(path, 'utf-8')).toBe(
      '# Solution Strategy\r\n\r\nWe use Valkey.\r\n\r\nIt stores sessions.\r\n\r\nTODO: cost\r\n'
    );
  });

  it('explains how to proceed without a file, edits, a section, or a workspace', async () => {
    expect((await edit([{ oldText: 'a', newText: 'b' }], '12_glossary')).message).toContain('update-section');
    expect((await edit([])).message).toContain('edits');
    expect((await edit([{ oldText: 'a', newText: 'b' }], '99_other')).message).toContain('Valid sections');

    const empty = createTestContext();
    const result = await editSectionHandler({ section: SECTION, edits: [{ oldText: 'a', newText: 'b' }] }, empty.context);
    empty.cleanup();
    expect(result.message).toContain('arc42-init');
  });
});
