/**
 * Tests for arc42-check tool
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { arc42CheckHandler, extractQualityGoals, type CheckFinding } from '../../tools/arc42-check.js';
import { arc42InitHandler } from '../../tools/arc42-init.js';
import { generateTemplateHandler } from '../../tools/generate-template.js';
import { ARC42_SECTIONS, type Arc42Section, type ToolContext } from '../../types.js';
import { createTestContext } from '../fixtures/test-helpers.js';

/** A small documentation without any gap */
const COMPLETE: Record<Arc42Section, string> = {
  '01_introduction_and_goals': `# Introduction and Goals

## Requirements Overview

The shop sells books.

## Quality Goals

| Priority | Quality Goal | Motivation |
|---|---|---|
| 1 | Performance | Customers leave slow shops |
| 2 | Security | We store addresses |

## Stakeholders

The sales team wants fewer support calls.
`,
  '02_architecture_constraints': '# Architecture Constraints\n\nWe have to run in the EU.\n',
  '03_context_and_scope':
    '# Context and Scope\n\n## Business Context\n\nCustomers order books.\n\n## Technical Context\n\nHTTPS only.\n',
  '04_solution_strategy': '# Solution Strategy\n\nA modular monolith, see [decisions](09_architecture_decisions.md).\n',
  '05_building_block_view': '# Building Block View\n\nThe shop has two modules.\n',
  '06_runtime_view': '# Runtime View\n\nA customer pays, then the order ships.\n',
  '07_deployment_view': '# Deployment View\n\nOne container.\n',
  '08_concepts': '# Concepts\n\nAll errors are logged.\n',
  '09_architecture_decisions':
    '# Architecture Decisions\n\n## ADR-001: Use Java\n\n**Status**: Accepted\n\n**Context**: Skills.\n\n**Decision**: Java.\n\n**Consequences**: Longer start.\n',
  '10_quality_requirements':
    '# Quality Requirements\n\n## Quality Scenarios\n\nPerformance: a page loads in 1 s.\n\nSecurity: a login fails after 5 attempts.\n',
  '11_technical_risks': '# Risks\n\nThe payment provider may fail.\n',
  '12_glossary': '# Glossary\n\n| Term | Definition |\n|---|---|\n| Order | A confirmed cart |\n'
};

describe('arc42-check', () => {
  let context: ToolContext;
  let cleanup: () => void;

  beforeEach(async () => {
    ({ context, cleanup } = createTestContext());
    await arc42InitHandler({ projectName: 'Shop', format: 'markdown' }, context);
    for (const section of ARC42_SECTIONS) write(section, COMPLETE[section]);
  });

  afterEach(() => cleanup());

  it('reports a file that is not encoded in UTF-8', async () => {
    writeFileSync(
      join(context.workspaceRoot, 'sections', '11_technical_risks.md'),
      Buffer.from('# Risks\n\nDie Größe der Aufträge.\n', 'latin1')
    );

    const result = await arc42CheckHandler({}, context);

    expect(result.data.findings).toMatchObject([{ rule: 'invalid-encoding', section: '11_technical_risks' }]);
  });

  it('handles very long lines of dashes quickly', async () => {
    write('11_technical_risks', `# Risks\n\n${'-'.repeat(3000)}x\n`);

    const start = performance.now();
    await arc42CheckHandler({}, context);

    expect(performance.now() - start).toBeLessThan(2000);
  }, 60_000);

  function write(section: Arc42Section, content: string, extension = 'md'): void {
    writeFileSync(join(context.workspaceRoot, 'sections', `${section}.${extension}`), content);
  }

  async function findings(sections?: Arc42Section[]): Promise<CheckFinding[]> {
    const result = await arc42CheckHandler(sections ? { sections } : {}, context);
    expect(result.success).toBe(true);
    return result.data.findings;
  }

  it('finds nothing in complete documentation', async () => {
    const result = await arc42CheckHandler({}, context);

    expect(result.data).toEqual({ workspaceRoot: context.workspaceRoot, errors: 0, warnings: 0, findings: [] });
    expect(result.message).toContain('comparison with the code');
  });

  it.each(['//cdn.example.com/a.png', '\\\\host\\share\\a.png', '%5C%5Chost%5Cshare%5Ca.png'])(
    'does not look for the network address %s in the file system', async address => {
      write('04_solution_strategy', `${COMPLETE['04_solution_strategy']}\n\n![Nodes](${address})\n`);

      expect((await arc42CheckHandler({}, context)).data.findings).toEqual([]);
    });

  // One planted defect per rule. The rule must report it, and nothing else may react.
  it.each<[string, Arc42Section, string, string, Partial<CheckFinding>]>([
    ['no-content', '02_architecture_constraints', 'We have to run in the EU.', '', {}],
    ['open-placeholder', '05_building_block_view', 'two modules', 'two modules. TBD', { line: 3 }],
    ['open-placeholder', '11_technical_risks', 'The payment provider', '[Risk 1]', { line: 3 }],
    ['missing-part', '03_context_and_scope', '## Technical Context', 'And:', {}],
    ['missing-part', '10_quality_requirements', '## Quality Scenarios', 'Scenarios:', {}],
    ['wrong-markup', '08_concepts', 'All errors', '== Errors\n\nAll errors', { severity: 'error', line: 3 }],
    ['broken-link', '04_solution_strategy', '09_architecture_decisions.md', '09_decisions.md', { severity: 'error', line: 3 }],
    ['broken-link', '07_deployment_view', 'One container.', '![Nodes](../images/nodes.png)', { severity: 'error', line: 3 }],
    ['incomplete-decision', '09_architecture_decisions', '**Consequences**', '**Remark**', { line: 3 }],
    ['goal-without-requirement', '10_quality_requirements', 'Security: a login', 'A login', {}]
  ])('reports %s in %s', async (rule, section, text, replacement, expected) => {
    expect(COMPLETE[section]).toContain(text);
    write(section, COMPLETE[section].replace(text, () => replacement));

    const found = await findings();

    expect(found).toHaveLength(1);
    expect(found[0]).toMatchObject({ rule, section, severity: 'warning', ...expected });
  });

  describe('in Vietnamese', () => {
    beforeEach(() => {
      writeFileSync(join(context.workspaceRoot, 'config.yaml'), 'projectName: Shop\nlanguage: VI\nformat: markdown\n');
    });

    const missingGoals = async (goals: string[], scenarios: string, rank = (index: number) => String(index + 1)) => {
      const rows = goals.map((goal, index) => `| ${rank(index)} | ${goal} |`).join('\n');
      write('01_introduction_and_goals',
        `# Giới thiệu và mục tiêu\n\n## Mục tiêu chất lượng\n\n| Mức ưu tiên | Mục tiêu chất lượng |\n|---|---|\n${rows}\n`);
      write('10_quality_requirements', `# Yêu cầu chất lượng\n\n## Kịch bản chất lượng\n\n${scenarios}\n`);
      return (await findings(['10_quality_requirements']))
        .filter(({ rule }) => rule === 'goal-without-requirement')
        .map(({ message }) => /"([^"]+)"/.exec(message)?.[1]);
    };

    it.each([
      ['Hiệu năng', 'Khả năng mở rộng'],
      ['Tính bảo mật', 'Tính linh hoạt được đảm bảo'],
      ['Khả năng bảo trì', 'Khả năng mở rộng được đảm bảo'],
      ['Độ tin cậy cao', 'Tốc độ cao'],
      ['Tính an toàn', 'Dữ liệu được xóa hoàn toàn'],
      ['Tính mở', 'Tính mới của dữ liệu'],
      ['Tính dễ sử dụng', 'Hệ thống sử dụng PostgreSQL'],
      ['Latency thấp', 'Chi phí thấp']
    ])('reports the goal %s if section 10 only says: %s', async (goal, scenarios) => {
      expect(await missingGoals([goal], scenarios)).toEqual([goal]);
    });

    it.each([
      ['Hiệu năng', 'Hiệu năng tốt.'],
      ['Tính bảo mật', '**Bảo mật**: khóa tài khoản'],
      ['Độ tin cậy cao', 'Hệ thống tin cậy'],
      ['Tính mở', 'Tính mở'],
      ['Tính dễ sử dụng', 'Người mới thấy dễ sử dụng'],
      ['Latency thấp', 'Latency p95 dưới 200 ms'],
      ['Uptime cao', 'Uptime 99,9 %'],
      ['UX tốt', 'UX: tối đa 3 bước'],
      ['Security', 'Secure by default']
    ])('accepts the goal %s if section 10 says: %s', async (goal, scenarios) => {
      expect(await missingGoals([goal], scenarios)).toEqual([]);
    });

    it('does not take the priority for the goal', async () => {
      const priorities = ['Cao', 'Trung bình', 'Thấp'];
      const goals = ['Tính bảo mật', 'Hiệu năng', 'Độ tin cậy'];
      expect(await missingGoals(goals, 'Mức cao, trung bình, thấp.', index => priorities[index])).toEqual(goals);
    });

    it('does not take a part of another word for the consequences of a decision', async () => {
      const decision = (end: string) => write('09_architecture_decisions',
        `# Quyết định kiến trúc\n\n## ADR-001: Dùng PostgreSQL\n\n**Trạng thái**: Đã chấp nhận\n\n**Bối cảnh**: Đơn hàng\n\n**Quyết định**: Dùng hệ quản trị cơ sở dữ liệu PostgreSQL\n${end}`);

      decision('');
      expect((await findings(['09_architecture_decisions'])).map(({ message }) => message))
        .toEqual(['ADR-001 does not state: consequences']);
      decision('\n**Hệ quả**: thêm một dịch vụ\n');
      expect(await findings(['09_architecture_decisions'])).toEqual([]);
    });
  });

  it('reports a duplicate decision number', async () => {
    const decision = COMPLETE['09_architecture_decisions'];
    write('09_architecture_decisions', `${decision}\n${decision.slice(decision.indexOf('## ADR'))}`);

    expect(await findings()).toEqual([expect.objectContaining({ rule: 'duplicate-decision', line: 13 })]);
  });

  it('reports a section that exists in both formats', async () => {
    write('12_glossary', '= Glossary\n\nOrder: a confirmed cart\n', 'adoc');

    expect(await findings()).toEqual([expect.objectContaining({ rule: 'duplicate-file', severity: 'error' })]);
  });

  it('reports an unreadable config first', async () => {
    writeFileSync(join(context.workspaceRoot, 'config.yaml'), 'projectName: Shop: Checkout\nformat: markdown\n');

    expect((await findings())[0]).toMatchObject({ rule: 'invalid-config', severity: 'error' });
  });

  it('reports example values taken over from the template', async () => {
    const { data } = await generateTemplateHandler({ section: '10_quality_requirements', format: 'asciidoc' }, context);
    const row = (data.template as string).split('\n').find(line => line.startsWith('|PERF-1'))!;
    write('10_quality_requirements', `${COMPLETE['10_quality_requirements']}\n| ID | Scenario |\n|---|---|\n${row}|\n`);

    expect(await findings()).toEqual([expect.objectContaining({ rule: 'template-example' })]);
  });

  it('accepts links to existing files, web pages, and anchors', async () => {
    mkdirSync(join(context.workspaceRoot, 'images'), { recursive: true });
    writeFileSync(join(context.workspaceRoot, 'images', 'my nodes.png'), '');
    write('07_deployment_view',
      '# Deployment View\n\n![Nodes](../images/my%20nodes.png) [web](https://example.org/a) [top](#top) `[x](missing.md`\n');

    expect(await findings()).toEqual([]);
  });

  it('ignores markup inside code blocks', async () => {
    write('08_concepts', '# Concepts\n\nErrors:\n\n```asciidoc\n== TODO\n[Risk](missing.md)\n```\n');

    expect(await findings()).toEqual([]);
  });

  it('limits the report to the requested sections', async () => {
    write('02_architecture_constraints', '# Architecture Constraints\n');
    write('05_building_block_view', '# Building Block View\n');

    expect((await findings(['05_building_block_view'])).map(finding => finding.section)).toEqual(['05_building_block_view']);
  });

  it('caps long reports and says so', async () => {
    write('09_architecture_decisions', `# Decisions\n\n${'## ADR-1: Same\n\nText.\n\n'.repeat(30)}`);

    const { data } = await arc42CheckHandler({}, context);

    expect(data.findings).toHaveLength(40);
    expect(data.omitted).toBe(data.errors + data.warnings - 40);
    expect(data.findings[0].severity).toBe('error');
  });

  describe('extractQualityGoals', () => {
    it.each([
      ['a Markdown table', 'markdown', '## Quality Goals\n\n| Prio | Goal |\n|--|--|\n| 1 | **Speed** |\n| 2 | Safety |\n\n## Other\n\n| 1 | No |\n'],
      ['an AsciiDoc table with one row per line', 'asciidoc', '== Quality Goals\n\n|===\n|Prio |Goal\n|1 |*Speed*\n|2 |Safety\n|===\n'],
      ['an AsciiDoc table with one cell per line', 'asciidoc', '== Quality Goals\n\n|===\n|Prio |Goal\n\n|1\n|Speed\n\n|2\n|Safety\n|===\n'],
      ['a list', 'markdown', '## Quality Goals\n\n1. **Speed**: fast\n2. Safety - no accidents\n']
    ] as const)('reads %s', (_, format, content) => {
      expect(extractQualityGoals(content, format, ['Quality Goals'])).toEqual(['Speed', 'Safety']);
    });

    it('returns nothing without the heading', () => {
      expect(extractQualityGoals('# Goals\n\n- Speed\n', 'markdown', ['Quality Goals'])).toEqual([]);
    });
  });
});
