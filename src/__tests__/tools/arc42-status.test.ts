/**
 * Tests for arc42-status tool
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { arc42StatusHandler, arc42StatusInputSchema, arc42StatusDescription } from '../../tools/arc42-status.js';
import { arc42InitHandler } from '../../tools/arc42-init.js';
import { generateTemplateHandler } from '../../tools/generate-template.js';
import { updateSectionHandler } from '../../tools/update-section.js';
import { createTestContext, createWorkspaceWithContent, ALL_SECTIONS } from '../fixtures/test-helpers.js';
import type { Arc42Section, ToolContext } from '../../types.js';

describe('arc42-status', () => {
  let context: ToolContext;
  let cleanup: () => void;

  beforeEach(() => {
    const testSetup = createTestContext();
    context = testSetup.context;
    cleanup = testSetup.cleanup;
  });

  afterEach(() => {
    cleanup();
  });

  describe('arc42Status schema definition', () => {
    it('should have a descriptive description', () => {
      expect(arc42StatusDescription).toContain('status');
      expect(arc42StatusDescription).toContain('arc42');
    });

    it('should have optional targetFolder parameter', () => {
      expect(arc42StatusInputSchema.targetFolder).toBeDefined();
      expect(arc42StatusInputSchema.targetFolder.isOptional()).toBe(true);
    });
  });

  describe('arc42StatusHandler', () => {
    const SECTION = '01_introduction_and_goals';

    async function initialize(config = 'projectName: my-project\nlanguage: EN\nformat: markdown\n'): Promise<void> {
      await mkdir(join(context.workspaceRoot, 'sections'), { recursive: true });
      await writeFile(join(context.workspaceRoot, 'config.yaml'), config);
    }

    async function writeSection(section: Arc42Section, content: string): Promise<void> {
      await writeFile(join(context.workspaceRoot, 'sections', `${section}.md`), content);
    }

    async function stateOf(section: Arc42Section): Promise<{ state: string; wordCount?: number }> {
      return (await arc42StatusHandler({}, context)).data.sections[section];
    }

    it('should fail if workspace is not initialized', async () => {
      const result = await arc42StatusHandler({}, context);
      expect(result.success).toBe(false);
      expect(result.message).toContain('not initialized');
      expect(result.message).toContain('arc42-init');
    });

    it('should report project, language, format, and location', async () => {
      await initialize('projectName: my-project\nlanguage: DE\nformat: markdown\n');

      const result = await arc42StatusHandler({}, context);

      expect(result.success).toBe(true);
      expect(result.message).toBe('0/12 sections written');
      expect(result.data).toMatchObject({
        projectName: 'my-project', language: 'DE', format: 'markdown', workspaceRoot: context.workspaceRoot
      });
      expect(result.data.warnings).toBeUndefined();
    });

    it('should stay small, because agents call it often', async () => {
      await arc42InitHandler({ projectName: 'my-project' }, context);

      const result = await arc42StatusHandler({}, context);

      expect(JSON.stringify(result).length).toBeLessThan(1200);
    });

    it('should report missing section files', async () => {
      await initialize();

      const result = await arc42StatusHandler({}, context);

      expect(result.data.progress).toEqual({ missing: 12 });
      ALL_SECTIONS.forEach(section => expect(result.data.sections[section]).toEqual({ state: 'missing' }));
    });

    it('should report a fresh workspace as empty', async () => {
      await arc42InitHandler({ projectName: 'my-project' }, context);

      expect((await arc42StatusHandler({}, context)).data.progress).toEqual({ empty: 12 });
    });

    it.each(['markdown', 'asciidoc'] as const)('should not count untouched %s templates as written', async format => {
      await arc42InitHandler({ projectName: 'my-project', format }, context);
      for (const section of ALL_SECTIONS) {
        const { data } = await generateTemplateHandler({ section }, context);
        await updateSectionHandler({ section, content: data.template }, context);
      }

      const result = await arc42StatusHandler({}, context);

      expect(result.message).toBe('0/12 sections written');
      expect(result.data.progress).toEqual({ template: 12 });
    });

    it('should count a short but finished section as written', async () => {
      await initialize();
      await writeSection('12_glossary', '# Glossary\n\n| Term | Definition |\n|---|---|\n| Order | A confirmed cart |\n');

      expect(await stateOf('12_glossary')).toMatchObject({ state: 'written' });
      expect((await arc42StatusHandler({}, context)).message).toBe('1/12 sections written');
    });

    it('should report open placeholders and missing parts as in progress', async () => {
      await initialize();
      await writeSection('04_solution_strategy', '# Solution Strategy\n\nWe use a modular monolith. TODO: justify it.\n');
      await writeSection(SECTION, '# Introduction and Goals\n\n## Requirements Overview\n\nThe shop sells books.\n');

      expect((await stateOf('04_solution_strategy')).state).toBe('in-progress');
      const { data } = await arc42StatusHandler({ detail: 'full' }, context);
      expect(data.sections['04_solution_strategy'].openPlaceholders).toEqual(['line 3: TODO']);
      expect(data.sections[SECTION].missingParts).toEqual(['Quality Goals', 'Stakeholders']);
    });

    it('should add file details on request', async () => {
      await initialize('projectName: my-project\nlanguage: DE\nformat: markdown\n');
      await writeSection('02_architecture_constraints', 'word1 word2 word3 word4 word5');

      const { data } = await arc42StatusHandler({ detail: 'full' }, context);

      expect(data.arc42Template).toContain('arc42 Template v');
      expect(data.sections[SECTION].title).toContain('Einführung');
      expect(data.sections['02_architecture_constraints']).toMatchObject({
        wordCount: 5,
        format: 'markdown',
        path: join(context.workspaceRoot, 'sections', '02_architecture_constraints.md'),
        revision: expect.stringMatching(/^[0-9a-f]{12}$/),
        lastModified: expect.stringMatching(/^\d{4}-/)
      });
    });

    it('should name the next section to work on, and why', async () => {
      await initialize();
      expect((await arc42StatusHandler({}, context)).nextSteps).toEqual([
        `Next unfinished section: ${SECTION} (missing). The quality goals and stakeholders decide what matters in all other sections`,
        'If the documentation is complete without it, review it with arc42-check'
      ]);
    });

    it('should recommend a check when every section is written', async () => {
      const { context: written, cleanup: remove } = createWorkspaceWithContent();
      try {
        const parts: Partial<Record<Arc42Section, string>> = {
          [SECTION]: '## Requirements Overview\n\n## Quality Goals\n\n## Stakeholders\n',
          '03_context_and_scope': '## Business Context\n\n## Technical Context\n',
          '10_quality_requirements': '## Quality Scenarios\n'
        };
        for (const section of ALL_SECTIONS) {
          await writeFile(
            join(written.workspaceRoot, 'sections', `${section}.md`),
            `# Title\n\nOwn text about the system.\n\n${parts[section] ?? ''}`
          );
        }

        const result = await arc42StatusHandler({ targetFolder: written.projectPath }, context);

        expect(result.message).toBe('12/12 sections written');
        expect(result.nextSteps?.[0]).toContain('arc42-check');
      } finally {
        remove();
      }
    });

    describe('config.yaml problems', () => {
      it('should fall back to EN and AsciiDoc without a config', async () => {
        await mkdir(join(context.workspaceRoot, 'sections'), { recursive: true });

        const { data } = await arc42StatusHandler({}, context);

        expect(data).toMatchObject({ language: 'EN', format: 'asciidoc' });
      });

      it('should warn about an unsupported language', async () => {
        await initialize('projectName: test\nlanguage: INVALID\nformat: markdown\n');

        const { data } = await arc42StatusHandler({}, context);

        expect(data.language).toBe('EN');
        expect(data.warnings[0]).toContain('INVALID');
      });

      it('should keep language and format of a config that version 2.x broke', async () => {
        await initialize('projectName: Shop: Checkout\nversion: 1.0.0\nformat: markdown\nlanguage: DE\n');

        const { data } = await arc42StatusHandler({}, context);

        expect(data).toMatchObject({ projectName: 'Shop: Checkout', language: 'DE', format: 'markdown' });
        expect(data.warnings[0]).toContain('not valid YAML');
      });
    });
  });
});
