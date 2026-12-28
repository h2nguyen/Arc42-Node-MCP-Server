/**
 * Tests for the generated arc42 help texts and the templates built around them
 */

import { describe, expect, it } from 'vitest';
import { analyze } from '../../content-analysis.js';
import { analyzeSection, getSectionReference } from '../../section-reference.js';
import { getGuidanceSource, getSectionGuidance, getSectionHelp } from '../../templates/arc42-help/index.js';
import { SUPPORTED_OUTPUT_FORMAT_CODES, templateProvider } from '../../templates/index.js';
import { languageRegistry, SUPPORTED_LANGUAGE_CODES } from '../../templates/locales/index.js';
import { PREVIOUS_TEMPLATE_LINES } from '../../templates/previous-lines.js';
import { ARC42_SECTIONS } from '../../types.js';

describe.each(SUPPORTED_LANGUAGE_CODES)('arc42 9.x content in %s', language => {
  it('has guidance for all sections without AsciiDoc leftovers', async () => {
    for (const section of ARC42_SECTIONS) {
      const guidance = await getSectionGuidance(section, language);
      expect(guidance.length, section).toBeGreaterThan(100);
      expect(guidance, section).not.toMatch(/link:http|image::|^\|===|^\[(?:options|role)|^(?:ifdef|endif)::|<<\w/m);
    }
  });

  it('names version and license of the guidance', () => {
    expect(getGuidanceSource(language)).toMatch(/^arc42 template \d+\.\d+(\.\d+)?-[A-Z]+, .*CC BY-SA 4\.0$/);
  });

  it('has the parts that arc42 expects in sections 1, 3, and 10', async () => {
    const parts = async (section: (typeof ARC42_SECTIONS)[number]) =>
      (await getSectionHelp(section, language)).slice(1).map(part => part.title);
    expect(await parts('01_introduction_and_goals')).toHaveLength(3);
    expect(await parts('03_context_and_scope')).toHaveLength(2);
    expect(await parts('10_quality_requirements')).toHaveLength(2);
  });

  it.each(SUPPORTED_OUTPUT_FORMAT_CODES)('has %s templates that count as template, not as content', async format => {
    for (const section of ARC42_SECTIONS) {
      const template = templateProvider.getTemplateForFormat(section, language, format);
      const { state, missingParts } = await analyzeSection(template, section, format, language);
      expect(state, section).toBe('template');
      expect(missingParts, section).toEqual([]);
    }
  });

  it.each(SUPPORTED_OUTPUT_FORMAT_CODES)('still knows the stakeholder table of %s templates until 3.1.1', async format => {
    const section = '01_introduction_and_goals';
    const previous = PREVIOUS_TEMPLATE_LINES[section]![language]![format];
    const lines = templateProvider.getTemplateForFormat(section, language, format).split('\n');
    // Only these rows end with the number of a section.
    const isStakeholder = (line: string) => /^\|.*\d\D{0,4}\]\s*\|?$/.test(line);
    const start = lines.findIndex(isStakeholder);
    expect(lines.filter(isStakeholder)).toHaveLength(4);
    lines.splice(start, 4, ...previous.split('\n'));

    const { state, placeholders, untouched } = await analyzeSection(lines.join('\n'), section, format, language);
    expect(state).toBe('template');
    expect(untouched).toBe(true);
    const cells = previous.split('\n').map(row => /(\[[^\]]+\])\s*\|?$/.exec(row)![1]);
    expect(placeholders.map(({ text }) => text)).toEqual(expect.arrayContaining(cells));
  });

  it.each(SUPPORTED_OUTPUT_FORMAT_CODES)('lists all languages in the %s guide', format => {
    const guide = templateProvider.getWorkflowGuideForFormat(language, format);
    const rows = guide.split('\n')
      .map(line => line.replace(/^\||\|$/g, '').split('|').map(cell => cell.trim()))
      .filter(([code]) => /^[A-Z]{2,3}$/.test(code));
    expect(Object.fromEntries(rows.map(([code, , nativeName]) => [code, nativeName]))).toEqual(
      Object.fromEntries(languageRegistry.getAll().map(({ code, nativeName }) => [code, nativeName]))
    );
    expect(rows).toHaveLength(SUPPORTED_LANGUAGE_CODES.length);
  });

  it('has templates of similar size in both formats', () => {
    const size = (format: (typeof SUPPORTED_OUTPUT_FORMAT_CODES)[number]) => ARC42_SECTIONS
      .reduce((sum, section) => sum + templateProvider.getTemplateForFormat(section, language, format).length, 0);
    const ratio = size('markdown') / size('asciidoc');
    expect(ratio).toBeGreaterThan(0.5);
    expect(ratio).toBeLessThan(2);
  });

  it.each(SUPPORTED_OUTPUT_FORMAT_CODES)('mentions every tool in the %s guide', format => {
    const guide = templateProvider.getWorkflowGuideForFormat(language, format);
    for (const tool of [
      'arc42-init', 'arc42-status', 'generate-template', 'get-section',
      'update-section', 'edit-section', 'add-decision', 'arc42-check'
    ]) {
      expect(guide).toContain(tool);
    }
  });

  it('finds an unfinished template after a single own sentence', async () => {
    const template = templateProvider.getTemplateForFormat('04_solution_strategy', language, 'asciidoc');
    const content = `${template}\n\nOwn sentence about the system.\n`;
    const reference = await getSectionReference('04_solution_strategy', language);
    expect(analyze(content, 'asciidoc', reference).state).toBe('in-progress');
  });
});
