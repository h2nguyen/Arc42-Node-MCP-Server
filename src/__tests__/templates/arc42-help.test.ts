/**
 * Tests for the generated arc42 help texts and the templates built around them
 */

import { describe, expect, it } from 'vitest';
import { analyze, headingsOf } from '../../content-analysis.js';
import { analyzeSection, getSectionReference } from '../../section-reference.js';
import { getGuidanceSource, getSectionGuidance, getSectionHelp } from '../../templates/arc42-help/index.js';
import { SUPPORTED_OUTPUT_FORMAT_CODES, templateProvider } from '../../templates/index.js';
import { languageRegistry, SUPPORTED_LANGUAGE_CODES } from '../../templates/locales/index.js';
import { getPreviousTemplates, PREVIOUS_PART_TITLES } from '../../templates/previous-templates/index.js';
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

  it('uses the titles of the arc42 template everywhere', async () => {
    const titles: string[] = [];
    for (const [index, section] of ARC42_SECTIONS.entries()) {
      const [title, ...parts] = (await getSectionHelp(section, language)).map(part => part.title);
      titles.push(title);
      expect(templateProvider.getSectionMetadata(section, language).title).toBe(title);
      for (const format of SUPPORTED_OUTPUT_FORMAT_CODES) {
        const template = templateProvider.getTemplateForFormat(section, language, format);
        const headings = headingsOf(template, format);
        expect(headings[0].text, format).toBe(`${index + 1}. ${title}`);
        if (['01', '03', '10'].includes(section.slice(0, 2))) {
          const own = headings.filter(({ level }) => level === 2).map(({ text }) => text);
          expect(own.slice(0, parts.length), `${section} ${format}`).toEqual(parts);
        }
        const link = /docs\.arc42\.org\/section-\d+\/\[([^\]]+)\]|\[([^\]]+)\]\(https:\/\/docs\.arc42\.org\/section/.exec(template);
        if (link) expect(link[1] ?? link[2], `${section} ${format}`).toBe(title);
      }
    }
    for (const format of SUPPORTED_OUTPUT_FORMAT_CODES) {
      for (const text of [
        templateProvider.getWorkflowGuideForFormat(language, format),
        templateProvider.getReadmeContentForFormat(language, 'Shop', format)
      ]) {
        const listed = [...text.matchAll(/^(?:\. \*|\d+\. \*\*)([^*]+)\*{1,2} [-—] /gm)].map(match => match[1]);
        expect(listed.slice(0, 12), format).toEqual(titles);
      }
    }
  });

  it.each(SUPPORTED_OUTPUT_FORMAT_CODES)('still knows the %s templates of earlier versions', async format => {
    for (const section of ARC42_SECTIONS) {
      const open: string[] = [];
      for (const previous of await getPreviousTemplates(section, language, format)) {
        const { state, untouched, placeholders } = await analyzeSection(previous, section, format, language);
        expect(untouched, section).toBe(true);
        expect(['empty', 'template'], section).toContain(state);
        open.push(...placeholders.map(({ text }) => text));
      }
      // The rows of the stakeholder table until 3.1.1. Vietnamese came later.
      if (section === '01_introduction_and_goals' && language !== 'VI') expect(open.length).toBeGreaterThanOrEqual(6);
    }
  });

  it('accepts the part titles of earlier versions', async () => {
    for (const section of ARC42_SECTIONS) {
      const official = (await getSectionHelp(section, language)).slice(1).map(part => part.title);
      const previous = PREVIOUS_PART_TITLES[section]?.[language];
      if (!previous) continue;
      expect(previous).toHaveLength(official.length);
      const content = official.map((title, index) => `## ${previous[index][0] ?? title}\n\nText.\n`).join('\n');
      expect((await analyzeSection(content, section, 'markdown', language)).missingParts, section).toEqual([]);
    }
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

it.each([
  ['asciidoc', '|===\n|PERF-1 |Người dùng mở trang tổng quan khi tải ở mức bình thường |< 200 ms |Cao\n' +
    '|MAINT-2 |Cập nhật phiên bản của một thư viện |< 4 giờ, gồm cả kiểm thử |Trung bình\n|===\n'],
  ['markdown', '| PERF-1 | Người dùng mở trang tổng quan khi tải ở mức bình thường | < 200 ms | Cao |\n' +
    '| MAINT-2 | Cập nhật phiên bản của một thư viện | < 4 giờ, gồm cả kiểm thử | Trung bình |\n']
] as const)('reports the Vietnamese example rows until 3.6.0 (%s)', async (format, rows) => {
  const { examples } = await analyzeSection(`Kịch bản:\n\n${rows}`, '10_quality_requirements', format, 'VI');
  expect(examples).toHaveLength(2);
});
