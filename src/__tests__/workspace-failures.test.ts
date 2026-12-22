/**
 * What happens when a write is interrupted: a full disk, a crash in the middle
 * of a re-initialization, or a process that was suspended and lost its lock.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync, readdirSync, rmSync, statSync, utimesSync, writeFileSync } from 'fs';
import { join } from 'path';
import type { ToolContext } from '../types.js';
import { createTestContext } from './fixtures/test-helpers.js';

const hooks = vi.hoisted(() => ({
  beforeRename: undefined as ((target: string) => void) | undefined,
  afterRename: undefined as ((target: string) => void) | undefined,
  afterWriteFile: undefined as ((path: string) => void) | undefined
}));

vi.mock('fs/promises', async importActual => {
  const actual = await importActual<typeof import('fs/promises')>();
  return {
    ...actual,
    rename: async (from: string, to: string) => {
      hooks.beforeRename?.(to);
      await actual.rename(from, to);
      hooks.afterRename?.(to);
    },
    writeFile: async (...args: Parameters<typeof actual.writeFile>) => {
      await actual.writeFile(...args);
      hooks.afterWriteFile?.(String(args[0]));
    }
  };
});

const { arc42InitHandler } = await import('../tools/arc42-init.js');
const { arc42StatusHandler } = await import('../tools/arc42-status.js');
const { getSectionHandler } = await import('../tools/get-section.js');
const { updateSectionHandler } = await import('../tools/update-section.js');
const { openWorkspace, withSectionLock } = await import('../workspace.js');

const GOALS = '01_introduction_and_goals';
const AUTHORED = '# Goals\n\nValuable content.';

describe('interrupted writes', () => {
  let context: ToolContext;
  let cleanup: () => void;
  const inWorkspace = (...parts: string[]) => join(context.workspaceRoot, ...parts);

  beforeEach(async () => {
    ({ context, cleanup } = createTestContext());
    await arc42InitHandler({ projectName: 'Shop', format: 'markdown', language: 'FR' }, context);
    await updateSectionHandler({ section: GOALS, content: AUTHORED }, context);
  });

  afterEach(() => {
    hooks.beforeRename = undefined;
    hooks.afterRename = undefined;
    hooks.afterWriteFile = undefined;
    vi.useRealTimers();
    cleanup();
  });

  it('names the backup and keeps the old workspace readable when a re-initialization stops halfway', async () => {
    let renames = 0;
    hooks.beforeRename = () => {
      if (++renames > 5) throw new Error('ENOSPC: no space left on device');
    };

    const result = await arc42InitHandler({ projectName: 'Shop', format: 'asciidoc', force: true }, context);
    hooks.beforeRename = undefined;

    expect(result.success).toBe(false);
    const backup = inWorkspace('.backup', readdirSync(inWorkspace('.backup')).find(name => name.startsWith('init-'))!);
    expect(result.message).toContain(backup);
    expect(readFileSync(join(backup, 'sections', `${GOALS}.md`), 'utf-8')).toBe(AUTHORED);
    expect(readFileSync(join(backup, 'config.yaml'), 'utf-8')).toContain('language: FR');
    const section = await getSectionHandler({ section: GOALS }, context);
    expect(section.data).toMatchObject({ content: AUTHORED, language: 'FR' });
  });

  it('points to the folder with the original content after an interrupted re-initialization', async () => {
    let renames = 0;
    hooks.beforeRename = () => {
      if (++renames > 5) throw new Error('ENOSPC: no space left on device');
    };
    await arc42InitHandler({ projectName: 'Shop', format: 'markdown', force: true }, context);
    hooks.beforeRename = undefined;
    const original = inWorkspace('.backup', readdirSync(inWorkspace('.backup')).find(name => name.startsWith('init-'))!);
    expect(readFileSync(join(original, 'sections', `${GOALS}.md`), 'utf-8')).toBe(AUTHORED);

    const status = await arc42StatusHandler({}, context);
    expect(status.data.warnings.join()).toContain(original);

    const second = await arc42InitHandler({ projectName: 'Shop', format: 'markdown', force: true }, context);
    expect(second.success).toBe(true);
    expect(second.data.backupPath).not.toBe(original);
    expect(second.data.warnings.join()).toContain(original);
  });

  it('can repeat a first initialization that stopped halfway', async () => {
    const fresh = createTestContext();
    try {
      let renames = 0;
      hooks.beforeRename = () => {
        if (++renames > 5) throw new Error('ENOSPC: no space left on device');
      };
      const args = { projectName: 'Shop', language: 'DE', format: 'markdown' };
      expect((await arc42InitHandler(args, fresh.context)).success).toBe(false);
      hooks.beforeRename = undefined;
      expect((await arc42StatusHandler({}, fresh.context)).data.warnings.join()).toContain('config.yaml');

      expect((await arc42InitHandler(args, fresh.context)).success).toBe(true);

      const { data } = await arc42StatusHandler({}, fresh.context);
      expect(data).toMatchObject({ projectName: 'Shop', language: 'DE', progress: { empty: 12 } });
      expect(data.warnings).toBeUndefined();
    } finally {
      fresh.cleanup();
    }
  });

  describe('when arc42-init loses its locks to another process', () => {
    const takeOver = (content: string) => {
      writeFileSync(inWorkspace('sections', `.${GOALS}.lock`), 'another process');
      writeFileSync(inWorkspace('sections', `${GOALS}.md`), content);
    };
    const force = () => arc42InitHandler({ projectName: 'New', format: 'asciidoc', force: true }, context);

    it('does not replace the configuration', async () => {
      hooks.afterWriteFile = path => {
        if (path.includes('config.yaml')) takeOver('# Goals\n\nNew text.');
      };

      expect((await force()).success).toBe(false);

      expect(readFileSync(inWorkspace('config.yaml'), 'utf-8')).toContain('language: FR');
      expect((await getSectionHandler({ section: GOALS }, context)).data.content).toContain('New text.');
    });

    it('does not delete what the other process wrote', async () => {
      hooks.afterRename = target => {
        if (target.endsWith('config.yaml')) takeOver('# Goals\n\nNew text.');
      };

      expect((await force()).success).toBe(false);

      expect((await getSectionHandler({ section: GOALS }, context)).data.content).toContain('New text.');
    });

    it('does not replace a section', async () => {
      hooks.afterWriteFile = path => {
        if (path.includes(`${GOALS}.md`) && path.endsWith('.tmp')) takeOver('# Goals\n\nNew text.');
      };

      const result = await arc42InitHandler({ projectName: 'New', format: 'markdown', force: true }, context);

      expect(result.success).toBe(false);
      expect(readFileSync(inWorkspace('sections', `${GOALS}.md`), 'utf-8')).toContain('New text.');
    });
  });

  it.each(['asciidoc', 'markdown'])('backs up what an editor saves during a re-initialization to %s', async format => {
    hooks.afterWriteFile = path => {
      if (path.includes('README') && path.endsWith('.tmp')) {
        writeFileSync(inWorkspace('sections', `${GOALS}.md`), '# Goals\n\nSaved in an editor.');
      }
    };

    const result = await arc42InitHandler({ projectName: 'Shop', format, force: true }, context);

    expect(result.success).toBe(true);
    expect(readFileSync(join(result.data.backupPath, 'sections', `${GOALS}.md`), 'utf-8')).toContain('Saved in an editor.');
  });

  it('does not write when another process took over the lock in the meantime', async () => {
    const lock = inWorkspace('sections', `.${GOALS}.lock`);
    hooks.afterWriteFile = path => {
      if (!path.endsWith('.tmp')) return;
      writeFileSync(lock, 'another process');
      writeFileSync(inWorkspace('sections', `${GOALS}.md`), '# Goals\n\nWritten by the other process.');
    };

    const result = await updateSectionHandler({ section: GOALS, mode: 'append', content: 'Late.' }, context);

    expect(result.success).toBe(false);
    expect(readFileSync(inWorkspace('sections', `${GOALS}.md`), 'utf-8')).toContain('Written by the other process.');
    expect(readFileSync(lock, 'utf-8')).toBe('another process');
    expect(readdirSync(inWorkspace('sections')).filter(name => name.endsWith('.tmp'))).toEqual([]);
  });

  it('gives a lock back that another process renewed at the last moment', async () => {
    const lock = inWorkspace('sections', `.${GOALS}.lock`);
    const longAgo = new Date(Date.now() - 60_000);
    writeFileSync(lock, 'crashed process');
    utimesSync(lock, longAgo, longAgo);
    hooks.beforeRename = target => {
      if (!target.startsWith(`${lock}.`)) return;
      hooks.beforeRename = undefined;
      writeFileSync(lock, 'faster process');
    };
    let claimed: string | undefined;
    hooks.afterRename = target => {
      if (target.startsWith(`${lock}.`)) claimed ??= target;
    };

    const pending = updateSectionHandler({ section: GOALS, mode: 'append', content: 'Late.' }, context);
    await expect.poll(() => claimed !== undefined && !existsSync(claimed), { timeout: 8_000 }).toBe(true);

    expect(readFileSync(lock, 'utf-8')).toBe('faster process');
    rmSync(lock);
    expect((await pending).success).toBe(true);
  });

  it('keeps a lock fresh while its holder is busy', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const opened = openWorkspace(context);
    if (!opened.ok) throw new Error('no workspace');
    const lock = inWorkspace('sections', `.${GOALS}.lock`);

    await withSectionLock(opened.value, GOALS, async () => {
      const longAgo = new Date(Date.now() - 60_000);
      utimesSync(lock, longAgo, longAgo);
      vi.advanceTimersByTime(5_000);
      await expect.poll(() => Date.now() - statSync(lock).mtimeMs, { timeout: 8_000 }).toBeLessThan(5_000);
    });
  });
});
