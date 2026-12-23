/**
 * Tests for documentation in other folders than arc42-docs
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, symlinkSync, writeFileSync
} from 'fs';
import { dirname, join } from 'path';
import { parseCommandLine } from '../command-line.js';
import { SUPPORTED_OUTPUT_FORMAT_CODES, templateProvider } from '../templates/index.js';
import { SUPPORTED_LANGUAGE_CODES } from '../templates/locales/index.js';
import { arc42InitHandler, arc42InitInputSchema, isGeneratedDocument } from '../tools/arc42-init.js';
import { TOOL_REGISTRY } from '../tools/index.js';
import type { ToolContext, ToolResponse } from '../types.js';
import { KNOWN_DOCS_FOLDERS } from '../workspace.js';
import { createTempDir } from './fixtures/test-helpers.js';

const SECTION = '12_glossary';
const OTHER_FOLDERS = KNOWN_DOCS_FOLDERS.filter(folder => folder !== 'arc42-docs');

describe('documentation folder', () => {
  let project: string;
  let cleanup: () => void;

  beforeEach(() => {
    ({ path: project, cleanup } = createTempDir('arc42-folder'));
  });

  afterEach(() => cleanup());

  const path = (...parts: string[]) => join(project, ...parts);
  const context = (docsFolder?: string): ToolContext =>
    parseCommandLine([project, ...(docsFolder ? ['--docs-folder', docsFolder] : [])]);
  const call = (name: string, args: Record<string, unknown> = {}, docsFolder?: string): Promise<ToolResponse> =>
    TOOL_REGISTRY.find(tool => tool.name === name)!.handler(args, context(docsFolder));

  function put(file: string, content: string): void {
    mkdirSync(dirname(path(file)), { recursive: true });
    writeFileSync(path(file), content);
  }

  /** Documentation that somebody wrote without this server */
  function handWritten(folder: string, text = `Terms of ${folder}.`): void {
    put(join(folder, 'sections', `${SECTION}.md`), `# Glossary\n\n${text}\n`);
  }

  const snapshot = (folder = '.') => Object.fromEntries(
    readdirSync(path(folder), { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => join(entry.parentPath, entry.name))
      .map(file => [file, readFileSync(file, 'utf-8')])
  );

  describe('finding existing documentation', () => {
    it.each(OTHER_FOLDERS)('works in %s without any configuration', async folder => {
      handWritten(folder);

      const status = await call('arc42-status');
      expect(status.data).toMatchObject({ workspaceRoot: path(folder), format: 'markdown' });
      const read = await call('get-section', { section: SECTION });
      expect(read.data.content).toContain(`Terms of ${folder}.`);
      const written = await call('update-section', { section: SECTION, content: 'New.', expectedRevision: read.data.revision });
      expect(written.data.path).toBe(path(folder, 'sections', `${SECTION}.md`));
      expect((await call('edit-section', { section: SECTION, edits: [{ oldText: 'New', newText: 'Newer' }] })).success).toBe(true);
      expect((await call('add-decision', {
        title: 'T', context: 'C', decision: 'D', positiveConsequences: ['P']
      })).data.path).toBe(path(folder, 'sections', '09_architecture_decisions.md'));
      expect((await call('arc42-check')).data.workspaceRoot).toBe(path(folder));
      expect((await call('generate-template', { section: SECTION })).data.format).toBe('markdown');
      expect((await call('arc42-workflow-guide')).data).toMatchObject({ workspaceRoot: path(folder), initialized: true });
      expect(existsSync(path('arc42-docs'))).toBe(false);
    });

    it('prefers arc42-docs and tells about the other documentation', async () => {
      handWritten('arc42');
      put('arc42-docs/config.yaml', 'projectName: Shop\n');

      const { data } = await call('arc42-status');

      expect(data.workspaceRoot).toBe(path('arc42-docs'));
      expect(data.warnings.join()).toContain(path('arc42'));
    });

    it('does not take a link to the documentation for a second one', async () => {
      handWritten('arc42');
      symlinkSync(path('arc42'), path('arc42-docs'));

      const { data } = await call('arc42-status');

      expect(data.workspaceRoot).toBe(path('arc42-docs'));
      expect(JSON.stringify(data.warnings)).not.toContain('documentation in');
    });

    it('asks instead of guessing, and every folder it names can be addressed', async () => {
      handWritten('arc42');
      handWritten('docs/architecture');
      handWritten('.', 'Terms of the root.');
      const before = snapshot();

      for (const { name } of TOOL_REGISTRY) {
        const result = await call(name, {
          projectName: 'Shop', section: SECTION, content: 'New.', edits: [{ oldText: 'Terms', newText: 'New' }],
          title: 'T', context: 'C', decision: 'D', positiveConsequences: ['P']
        });
        expect(result.success).toBe(false);
        for (const folder of ['arc42', 'docs/architecture']) expect(result.message).toContain(path(folder));
      }
      expect(snapshot()).toEqual(before);

      for (const [folder, text] of [['arc42', 'arc42'], ['docs/architecture', 'docs/architecture'], ['.', 'the root']]) {
        const read = await call('get-section', { section: SECTION, targetFolder: path(folder) });
        expect(read.data.content).toContain(`Terms of ${text}.`);
      }
    });

    it.each(['documentation/software', '.'])('works in %s as targetFolder or as the project', async folder => {
      handWritten(folder);
      const elsewhere = { projectPath: '/nowhere', workspaceRoot: '/nowhere/arc42-docs' };
      const status = TOOL_REGISTRY.find(tool => tool.name === 'arc42-status')!.handler;

      expect((await status({ targetFolder: path(folder) }, elsewhere)).data.workspaceRoot).toBe(path(folder));
      expect((await status({}, parseCommandLine([path(folder)]))).data.workspaceRoot).toBe(path(folder));
    });

    it.each([[[]], [['targetFolder']]])('prefers arc42-docs to section files of the project itself (%j)', async passed => {
      handWritten('.', 'Terms of the root.');
      handWritten('arc42-docs');
      const args = passed.length > 0 ? { targetFolder: project } : {};

      expect((await call('get-section', { section: SECTION, ...args })).data.content).toContain('Terms of arc42-docs.');
      expect((await call('arc42-status', args)).data.warnings.join()).toContain(`documentation in ${project},`);
    });

    it('tells about other documentation when targetFolder is a project with section files', async () => {
      handWritten('.', 'Terms of the root.');
      handWritten('arc42');

      const { data } = await call('arc42-status', { targetFolder: project });

      expect(data.workspaceRoot).toBe(project);
      expect(data.warnings.join()).toContain(path('arc42'));
    });

    it.each(['config.yaml', 'sections/intro.md'])('does not take a project named arc42-docs with %s for documentation', async file => {
      put(`arc42-docs/${file}`, 'title: Something else\n');
      const init = TOOL_REGISTRY.find(tool => tool.name === 'arc42-init')!.handler;

      const created = await init({ projectName: 'Shop' }, parseCommandLine([path('arc42-docs')]));

      expect(created.data.workspaceRoot).toBe(path('arc42-docs/arc42-docs'));
    });

    it('does not take configuration or sections of something else for documentation', async () => {
      put('docs/architecture/config.yaml', 'baseURL: https://example.org\n');
      put('architecture/sections/intro.md', '# Intro\n');

      const status = await call('arc42-status');

      expect(status.success).toBe(false);
      expect(status.message).toContain('targetFolder');
      expect(status.message).toContain('arc42-init');
    });

    it('says which files it expects if the documentation has another layout', async () => {
      put('docs/arc42/01_introduction_and_goals.adoc', '= Goals\n');

      for (const args of [{}, { targetFolder: path('docs/arc42') }]) {
        const { message } = await call('arc42-status', args);
        expect(message).toContain('sections/01_introduction_and_goals.adoc or .md');
        expect(message).toContain(args.targetFolder ?? project);
      }
    });
  });

  describe('creating documentation', () => {
    it.each(KNOWN_DOCS_FOLDERS)('creates %s, where the next call finds it', async docsFolder => {
      const created = await call('arc42-init', { projectName: 'Shop', docsFolder, language: 'DE', format: 'markdown' });

      expect(created.data).toMatchObject({ workspaceRoot: path(docsFolder) });
      expect(created.data.warnings).toBeUndefined();
      expect((await call('arc42-status')).data).toMatchObject({
        workspaceRoot: path(docsFolder), projectName: 'Shop', language: 'DE', format: 'markdown'
      });
    });

    it('offers exactly the folders that the tools find', async () => {
      expect(arc42InitInputSchema.docsFolder.unwrap().options).toEqual([...KNOWN_DOCS_FOLDERS]);

      for (const docsFolder of ['documentation', '../elsewhere', '/tmp/x', '']) {
        const refused = await call('arc42-init', { projectName: 'Shop', docsFolder });
        expect(refused.success).toBe(false);
        expect(refused.message).toContain('--docs-folder');
      }
      expect(readdirSync(project)).toEqual([]);
    });

    it.each([
      ['arc42', undefined, false], ['arc42', undefined, true],
      ['arc42-docs', undefined, false], ['arc42-docs', undefined, true],
      ['handbook', 'handbook', false], ['handbook', 'handbook', true]
    ])('does not create a second workspace next to %s (option: %s, force: %s)', async (existing, option, force) => {
      handWritten(existing);
      const before = snapshot();

      for (const docsFolder of KNOWN_DOCS_FOLDERS.filter(folder => folder !== existing)) {
        const refused = await call('arc42-init', { projectName: 'Shop', force, docsFolder }, option);
        expect(refused.success).toBe(false);
        expect(refused.message).toContain(path(existing));
      }
      expect(snapshot()).toEqual(before);
    });

    it('starts over in a folder it found only if the call names it', async () => {
      handWritten('arc42');
      const before = snapshot();

      const refused = await call('arc42-init', { projectName: 'Shop', force: true });

      expect(refused.message).toContain(`${path('arc42')}, which this call does not name`);
      expect(snapshot()).toEqual(before);
    });

    it('explains docsFolder together with the documentation folder as targetFolder', async () => {
      handWritten('arc42');

      const refused = await call('arc42-init', {
        projectName: 'Shop', force: true, docsFolder: 'arc42', targetFolder: path('arc42')
      });

      expect(refused.message).toContain('Leave out docsFolder');
    });

    it('replaces its own README and main document when an interrupted call is repeated', async () => {
      const args = { projectName: 'Old', docsFolder: 'docs/arc42' };
      await call('arc42-init', args);
      rmSync(path('docs/arc42/config.yaml')); // written last

      const repeated = await call('arc42-init', { ...args, projectName: 'New', format: 'markdown' });

      expect(repeated.success).toBe(true);
      expect(readdirSync(path('docs/arc42')).filter(name => name.includes('.')).sort())
        .toEqual(['.backup', 'README.md', 'arc42-documentation.md', 'config.yaml']);
      expect(readFileSync(path('docs/arc42/README.md'), 'utf-8')).toContain('# New - ');
    });

    it.each(['asciidoc', 'markdown'])('keeps the README of somebody else when it starts over (%s)', async format => {
      const text = 'We document the architecture following the arc42 template.\n';
      put('README.md', text);
      await call('arc42-init', { projectName: 'Shop', format }, '.');

      const again = await call('arc42-init', { projectName: 'Shop', format, force: true }, '.');

      expect(again.success).toBe(true);
      expect(again.data.warnings.join()).toContain('README.md');
      expect(readFileSync(path('README.md'), 'utf-8')).toBe(text);
    });

    it.each([
      ['docsFolder', () => ({ docsFolder: 'arc42' })],
      ['targetFolder', () => ({ targetFolder: path('arc42') })]
    ])('starts over in a folder that %s names, with a backup', async (_, args) => {
      handWritten('arc42');

      const result = await call('arc42-init', { projectName: 'Shop', force: true, ...args() });

      expect(result.data.workspaceRoot).toBe(path('arc42'));
      expect(readFileSync(join(result.data.backupPath, 'sections', `${SECTION}.md`), 'utf-8')).toContain('Terms of arc42.');
    });

    it('recognizes the existing folder behind a link', async () => {
      handWritten('arc42');
      symlinkSync(path('arc42'), path('arc42-docs'));
      const before = snapshot('arc42');

      const refused = await call('arc42-init', { projectName: 'Shop', docsFolder: 'arc42' });

      expect(refused.message).toContain('already exists');
      expect(snapshot('arc42')).toEqual(before);
    });

    it.each([
      ['asciidoc', false], ['markdown', false], ['asciidoc', true], ['markdown', true]
    ])('leaves files of somebody else alone (%s, force: %s)', async (format, force) => {
      put('docs/architecture/README.md', 'Ours.');
      put('docs/architecture/arc42-documentation.adoc', 'Ours, too.');

      const result = await call('arc42-init', { projectName: 'Shop', docsFolder: 'docs/architecture', format, force });

      expect(result.success).toBe(true);
      for (const name of ['README.md', 'arc42-documentation.adoc']) expect(result.data.warnings.join()).toContain(name);
      expect(result.data.backupPath).toBeUndefined();
      expect(readFileSync(path('docs/architecture/README.md'), 'utf-8')).toBe('Ours.');
      expect(readFileSync(path('docs/architecture/arc42-documentation.adoc'), 'utf-8')).toBe('Ours, too.');
      expect((await call('arc42-status')).data.workspaceRoot).toBe(path('docs/architecture'));
    });

    it.each([false, true])('does not replace the configuration of something else (force: %s)', async force => {
      put('docs/architecture/config.yaml', 'baseURL: https://example.org\n');
      const before = snapshot();

      const refused = await call('arc42-init', { projectName: 'Shop', docsFolder: 'docs/architecture', force });

      expect(refused.success).toBe(false);
      expect(refused.message).toContain(path('docs/architecture/config.yaml'));
      expect(refused.message).not.toContain('force');
      expect(snapshot()).toEqual(before);
    });
  });

  describe('--docs-folder', () => {
    it.each(['documentation/software', 'docs', '.'])('creates and finds %s', async folder => {
      const created = await call('arc42-init', { projectName: 'Shop' }, folder);

      expect(created.data.workspaceRoot).toBe(path(folder));
      expect((await call('arc42-status', {}, folder)).data.projectName).toBe('Shop');
    });

    it('applies to a targetFolder as well', async () => {
      mkdirSync(path('other'));

      const created = await call('arc42-init', { projectName: 'Shop', targetFolder: path('other') }, 'handbook');

      expect(created.data.workspaceRoot).toBe(path('other/handbook'));
      expect((await call('arc42-status', { targetFolder: path('other') }, 'handbook')).success).toBe(true);
    });

    it('is a preference: documentation in another folder is still found', async () => {
      handWritten('arc42-docs');
      expect((await call('arc42-status', {}, 'handbook')).data.workspaceRoot).toBe(path('arc42-docs'));

      handWritten('handbook');
      expect((await call('arc42-status', {}, 'handbook')).data.workspaceRoot).toBe(path('handbook'));
    });

    it('starts over in the configured folder without naming it again', async () => {
      handWritten('handbook');

      expect((await call('arc42-init', { projectName: 'Shop', force: true }, 'handbook')).data.backupPath).toBeDefined();
    });
  });

  // A cloned project may contain links that somebody else placed there.
  describe('links that leave the project', () => {
    let outside: string;
    let cleanupOutside: () => void;

    beforeEach(() => {
      ({ path: outside, cleanup: cleanupOutside } = createTempDir('arc42-outside'));
    });

    afterEach(() => cleanupOutside());

    it('does not create documentation behind a link in the path', async () => {
      symlinkSync(outside, path('docs'));

      for (const [args, folder] of [[{ docsFolder: 'docs/arc42' }], [{}, 'docs/a/b']] as const) {
        const refused = await call('arc42-init', { projectName: 'Shop', ...args }, folder);
        expect(refused.success).toBe(false);
        expect(refused.message).toContain(path('docs'));
      }
      expect(readdirSync(outside)).toEqual([]);
    });

    it('does not create anything behind a link to a missing folder', async () => {
      symlinkSync(join(outside, 'missing'), path('docs'));

      expect((await call('arc42-init', { projectName: 'Shop', docsFolder: 'docs/arc42' })).success).toBe(false);
      expect(readdirSync(outside)).toEqual([]);
    });

    it('refuses such documentation, and its advice works', async () => {
      handWritten('arc42', 'Secret.');
      renameSync(path('arc42'), join(outside, 'handbook'));
      symlinkSync(join(outside, 'handbook'), path('arc42'));

      const refused = await call('get-section', { section: SECTION });

      expect(refused.success).toBe(false);
      expect(JSON.stringify(refused)).not.toContain('Secret.');
      const [, advised] = /pass (\S+) as targetFolder/.exec(refused.message)!;
      expect((await call('get-section', { section: SECTION, targetFolder: advised })).data.content).toContain('Secret.');
    });

    it('neither offers nor accepts such a link as targetFolder', async () => {
      handWritten('docs/arc42', 'Secret.');
      renameSync(path('docs/arc42'), join(outside, 'theirs'));
      symlinkSync(join(outside, 'theirs'), path('docs/arc42'));
      handWritten('arc42');

      const status = await call('arc42-status');
      expect(status.data.workspaceRoot).toBe(path('arc42'));
      expect(JSON.stringify(status)).not.toContain(path('docs/arc42'));

      const written = await call('update-section', { section: SECTION, content: 'New.', targetFolder: path('docs/arc42') });
      expect(written.success).toBe(false);
      expect(written.message).toContain(join('theirs'));
      expect(readFileSync(join(outside, 'theirs', 'sections', `${SECTION}.md`), 'utf-8')).toContain('Secret.');
    });

    it.each([
      ['an alias of the project path', 'docs/arc42', undefined],
      ['a linked parent folder', 'docs', undefined],
      ['the project folder as documentation folder', 'docs/arc42', '.']
    ])('does not accept such a link through %s', async (_, link, option) => {
      const target = join(outside, link === 'docs' ? '.' : 'arc42');
      mkdirSync(join(outside, 'arc42', 'sections'), { recursive: true });
      writeFileSync(join(outside, 'arc42', 'sections', `${SECTION}.md`), 'Secret.');
      mkdirSync(dirname(path(link)), { recursive: true });
      symlinkSync(target, path(link));
      const alias = join(outside, 'alias');
      symlinkSync(project, alias);

      for (const base of [project, alias]) {
        for (const folder of link === 'docs' ? ['docs/arc42', 'docs'] : ['docs/arc42']) {
          const read = await call('get-section', { section: SECTION, targetFolder: join(base, folder) }, option);
          expect(read.success).toBe(false);
          expect(JSON.stringify(read)).not.toContain('Secret.');
        }
      }
    });

    it('does not create a new kind of folder in a linked targetFolder', async () => {
      symlinkSync(outside, path('docs'));

      for (const [args, option] of [[{ docsFolder: 'arc42' }, undefined], [{}, 'handbook']] as const) {
        const refused = await call('arc42-init', { projectName: 'Shop', targetFolder: path('docs'), ...args }, option);
        expect(refused.success).toBe(false);
        expect(refused.message).toContain(path('docs'));
      }
      expect(readdirSync(outside)).toEqual([]);
    });

    it('still works with arc42-docs of a linked project that targetFolder names', async () => {
      symlinkSync(outside, path('service'));

      const created = await call('arc42-init', { projectName: 'Service', targetFolder: path('service') });

      expect(created.data.workspaceRoot).toBe(path('service/arc42-docs'));
      expect((await call('arc42-status', { targetFolder: path('service') })).success).toBe(true);
    });

    it.each([
      ['arc42-docs', undefined, {}],
      ['docs/arc42', undefined, { docsFolder: 'docs/arc42' }],
      ['handbook', 'handbook', {}]
    ])('gives advice for %s as a link to an empty folder that leads there', async (link, option, args) => {
      mkdirSync(join(outside, 'arc42-docs'));
      mkdirSync(dirname(path(link)), { recursive: true });
      symlinkSync(join(outside, 'arc42-docs'), path(link));

      const refused = await call('arc42-init', { projectName: 'Shop', ...args }, option);

      const [, advised, docsFolder] = /pass (\S+) as targetFolder, and to arc42-init also "(\S+)" as docsFolder/.exec(refused.message)!;
      const created = await call('arc42-init', { projectName: 'Shop', targetFolder: advised, docsFolder }, option);
      expect(created.data.workspaceRoot).toBe(join(advised, 'arc42-docs'));
      expect(readdirSync(join(outside, 'arc42-docs'))).toContain('config.yaml');
    });

    it.each(['architecture', 'arc42', 'handbook', 'arc42-docs'])('protects a repository named %s that is the documentation', async name => {
      put('neighbour/.env', 'Secret.');
      put(`${name}/sections/01_introduction_and_goals.md`, '# Goals\n');
      symlinkSync(path('neighbour/.env'), path(name, 'sections', `${SECTION}.md`));
      const read = TOOL_REGISTRY.find(tool => tool.name === 'get-section')!.handler;

      for (const refused of [
        await read({ section: SECTION }, parseCommandLine([path(name)])),
        await read({ section: SECTION, targetFolder: path(name) }, parseCommandLine([path(name)]))
      ]) {
        expect(refused.success).toBe(false);
        expect(JSON.stringify(refused)).not.toContain('Secret.');
      }
    });
  });

  it('recognizes the documents that earlier versions generated', () => {
    for (const language of SUPPORTED_LANGUAGE_CODES) {
      for (const format of SUPPORTED_OUTPUT_FORMAT_CODES) {
        const readme = templateProvider.getReadmeContentForFormat(language, 'Shop', format);
        expect(isGeneratedDocument(readme), `${language} ${format}`).toBe(true);
        expect(isGeneratedDocument(readme.replaceAll('\n', '\r\n')), `${language} ${format} CRLF`).toBe(true);
      }
    }
    expect(isGeneratedDocument('# Shop\n\nThis document describes the architecture of Shop following the arc42 template.\n')).toBe(true);
    expect(isGeneratedDocument('# Docs\n\n- sections/ holds our texts\n- config.yaml of the website\n')).toBe(false);
  });

  it('refuses a relative targetFolder in arc42-init, too', async () => {
    const refused = await arc42InitHandler({ projectName: 'Shop', targetFolder: 'docs', docsFolder: 'arc42' }, context());

    expect(refused.message).toContain('absolute path');
  });
});
