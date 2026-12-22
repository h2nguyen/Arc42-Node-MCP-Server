/**
 * Tests for workspace access: configuration, location, and file choice
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync
} from 'fs';
import { join } from 'path';
import { parse } from 'yaml';
import { arc42CheckHandler } from '../tools/arc42-check.js';
import { arc42InitHandler } from '../tools/arc42-init.js';
import { arc42StatusHandler } from '../tools/arc42-status.js';
import { arc42WorkflowGuideHandler } from '../tools/arc42-workflow-guide.js';
import { generateTemplateHandler } from '../tools/generate-template.js';
import { getSectionHandler } from '../tools/get-section.js';
import { updateSectionHandler } from '../tools/update-section.js';
import type { ToolContext } from '../types.js';
import { readConfig } from '../workspace.js';
import { createTestContext } from './fixtures/test-helpers.js';

const SECTION = '12_glossary';

describe('workspace', () => {
  let context: ToolContext;
  let cleanup: () => void;

  beforeEach(() => {
    ({ context, cleanup } = createTestContext());
  });

  afterEach(() => cleanup());

  const file = (...parts: string[]) => join(context.workspaceRoot, ...parts);

  it.each([
    'Shop: Checkout', '#1 Platform', '[Alpha]', '"quoted" \'names\'', 'yes', '42', '- dash', 'Größe & Maß 日本', 'a\nb: c'
  ])('stores the project name %j as valid YAML', async projectName => {
    await arc42InitHandler({ projectName, language: 'DE' }, context);

    const expected = projectName.replace(/\s+/g, ' ');
    expect(parse(readFileSync(file('config.yaml'), 'utf-8'))).toMatchObject({ projectName: expected, language: 'DE' });
    expect(readConfig(context.workspaceRoot)).toMatchObject({ projectName: expected, language: 'DE' });
    expect(readConfig(context.workspaceRoot).problem).toBeUndefined();
  });

  it('initializes a folder that exists but is empty', async () => {
    mkdirSync(context.workspaceRoot);

    expect((await arc42InitHandler({ projectName: 'Shop' }, context)).success).toBe(true);
  });

  it('can be initialized again after the first attempt failed', async () => {
    mkdirSync(context.workspaceRoot);
    writeFileSync(file('images'), 'a file, not a folder');
    expect((await arc42InitHandler({ projectName: 'Shop' }, context)).success).toBe(false);
    rmSync(file('images'));

    expect((await arc42InitHandler({ projectName: 'Shop' }, context)).success).toBe(true);
  });

  it('lets only one of several parallel calls create the workspace', async () => {
    const results = await Promise.all(
      ['A', 'B', 'C'].map(projectName => arc42InitHandler({ projectName }, context))
    );

    const winner = results.filter(result => result.success);
    expect(winner).toHaveLength(1);
    expect(readConfig(context.workspaceRoot).projectName).toBe(winner[0].data.projectName);
  });

  it('gives templates and guide the language and format of the workspace', async () => {
    await arc42InitHandler({ projectName: 'Shop', language: 'FR', format: 'markdown' }, context);

    const template = await generateTemplateHandler({ section: SECTION }, context);
    expect(template.data).toMatchObject({ language: 'FR', format: 'markdown', title: 'Glossaire' });
    expect(template.data.template).toMatch(/^# /);
    const guide = await arc42WorkflowGuideHandler({}, context);
    expect(guide.data).toMatchObject({ language: 'FR', format: 'markdown', initialized: true });

    const explicit = await generateTemplateHandler({ section: SECTION, language: 'EN', format: 'adoc' }, context);
    expect(explicit.data).toMatchObject({ language: 'EN', format: 'asciidoc' });
  });

  it('returns template or guidance alone on request', async () => {
    const template = (await generateTemplateHandler({ section: SECTION, include: 'template' }, context)).data;
    const guidance = (await generateTemplateHandler({ section: SECTION, include: 'guidance' }, context)).data;

    expect(Object.keys(template)).not.toContain('guidance');
    expect(Object.keys(guidance)).not.toContain('template');
    expect(guidance.guidance).toContain('translation');
  });

  it('rejects a relative targetFolder with the reason', async () => {
    const result = await getSectionHandler({ section: SECTION, targetFolder: 'docs' }, context);

    expect(result.message).toContain('absolute path');
  });

  it('accepts the arc42-docs folder itself as targetFolder', async () => {
    await arc42InitHandler({ projectName: 'Shop' }, context);

    const result = await getSectionHandler({ section: SECTION, targetFolder: context.workspaceRoot }, context);

    expect(result.data.metadata.path).toBe(file('sections', `${SECTION}.adoc`));
  });

  it('does not let an empty file of the configured format hide written content', async () => {
    await arc42InitHandler({ projectName: 'Shop', format: 'markdown' }, context);
    writeFileSync(file('sections', `${SECTION}.adoc`), '= Glossary\n\nOrder: a confirmed cart\n');

    expect((await getSectionHandler({ section: SECTION }, context)).data.format).toBe('asciidoc');

    writeFileSync(file('sections', `${SECTION}.md`), '# Glossary\n\nOrder: a paid cart\n');
    expect((await getSectionHandler({ section: SECTION }, context)).data.format).toBe('markdown');
  });

  it('warns about markup of the other format', async () => {
    await arc42InitHandler({ projectName: 'Shop', format: 'asciidoc' }, context);

    const result = await updateSectionHandler(
      { section: SECTION, content: '# Glossary\n\n| Term | Definition |\n|---|---|\n| Order | A cart |\n' }, context
    );

    expect(result.data.warnings[0]).toContain('Line 4 is not asciidoc markup');
  });

  it('writes a linked section through the link and keeps its permissions', async () => {
    await arc42InitHandler({ projectName: 'Shop', format: 'markdown' }, context);
    const target = join(context.projectPath, 'shared.md');
    writeFileSync(target, 'old');
    chmodSync(target, 0o640);
    rmSync(file('sections', `${SECTION}.md`));
    symlinkSync(target, file('sections', `${SECTION}.md`));

    await updateSectionHandler({ section: SECTION, content: 'new' }, context);

    expect(readFileSync(target, 'utf-8')).toBe('new');
    expect(statSync(target).mode & 0o777).toBe(0o640);
    expect(readdirSync(context.projectPath).sort()).toEqual(['arc42-docs', 'shared.md']);
  });

  // A cloned project may contain links that somebody else placed there.
  describe('links that leave the project', () => {
    let outside: string;
    let cleanupOutside: () => void;

    beforeEach(async () => {
      const other = createTestContext();
      outside = other.context.projectPath;
      cleanupOutside = other.cleanup;
      await arc42InitHandler({ projectName: 'Shop', format: 'markdown' }, context);
      await updateSectionHandler({ section: SECTION, content: 'Terms.' }, context);
      await updateSectionHandler({ section: SECTION, content: 'More terms.' }, context);
    });

    afterEach(() => cleanupOutside());

    it.each([
      `sections/${SECTION}.md`, `sections/${SECTION}.adoc`, 'config.yaml', 'README.md', 'arc42-documentation.md',
      'sections', 'images', '.backup', '.backup/sections'
    ])('refuses to work with %s as such a link', async name => {
      const target = join(outside, 'target');
      if (/\.\w+$/.test(name) && name !== '.backup') writeFileSync(target, 'projectName: secret');
      else {
        mkdirSync(target);
        writeFileSync(join(target, '.gitignore'), 'secret');
        writeFileSync(join(target, `${SECTION}.md`), 'secret');
      }
      const snapshot = () => readdirSync(outside, { recursive: true, withFileTypes: true })
        .map(entry => [entry.name, entry.isFile() ? readFileSync(join(entry.parentPath, entry.name), 'utf-8') : '']);
      const before = snapshot();
      rmSync(file(name), { recursive: true, force: true });
      symlinkSync(target, file(name));

      const results = await Promise.all([
        getSectionHandler({ section: SECTION }, context),
        arc42StatusHandler({}, context),
        arc42CheckHandler({}, context),
        generateTemplateHandler({ section: SECTION }, context),
        updateSectionHandler({ section: SECTION, content: 'new' }, context),
        arc42InitHandler({ projectName: 'New', force: true }, context)
      ]);

      for (const result of results) {
        expect(result.success).toBe(false);
        expect(result.message).toContain(file(name));
        expect(JSON.stringify(result)).not.toContain('secret');
      }
      expect(snapshot()).toEqual(before);
    });

    it('does not write through a linked .gitignore in the backup folder', async () => {
      const target = join(outside, 'target');
      writeFileSync(target, 'theirs');
      rmSync(file('.backup', '.gitignore'));
      symlinkSync(target, file('.backup', '.gitignore'));

      expect((await updateSectionHandler({ section: SECTION, content: 'new' }, context)).success).toBe(true);

      expect(readFileSync(target, 'utf-8')).toBe('theirs');
    });

    it('works when the whole workspace is a link', async () => {
      renameSync(context.workspaceRoot, join(outside, 'docs'));
      symlinkSync(join(outside, 'docs'), context.workspaceRoot);

      const result = await updateSectionHandler({ section: SECTION, content: 'new' }, context);

      expect(result.success).toBe(true);
      expect(existsSync(result.data.backupPath)).toBe(true);
      expect(readFileSync(join(outside, 'docs', 'sections', `${SECTION}.md`), 'utf-8')).toBe('new');
    });
  });
});
