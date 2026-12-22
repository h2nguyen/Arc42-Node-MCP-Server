/**
 * Tests for add-decision tool
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { ADR_LABELS } from '../../templates/adr-labels.js';
import { SUPPORTED_LANGUAGE_CODES } from '../../templates/locales/index.js';
import { addDecisionHandler } from '../../tools/add-decision.js';
import { arc42CheckHandler } from '../../tools/arc42-check.js';
import { arc42InitHandler } from '../../tools/arc42-init.js';
import { generateTemplateHandler } from '../../tools/generate-template.js';
import { updateSectionHandler } from '../../tools/update-section.js';
import type { ToolContext } from '../../types.js';
import { createTestContext } from '../fixtures/test-helpers.js';

const SECTION = '09_architecture_decisions';
const DECISION = {
  title: 'Use PostgreSQL',
  context: 'Orders need transactions.',
  decision: 'We store orders in PostgreSQL.',
  positiveConsequences: ['ACID transactions'],
  negativeConsequences: ['One more service to operate'],
  alternatives: [{ name: 'MongoDB', reason: 'the team has no experience with it' }]
};

describe('add-decision', () => {
  let context: ToolContext;
  let cleanup: () => void;

  beforeEach(() => {
    ({ context, cleanup } = createTestContext());
  });

  afterEach(() => cleanup());

  const init = (language: string, format: string) =>
    arc42InitHandler({ projectName: 'Shop', language, format }, context);
  const path = (extension: string) => join(context.workspaceRoot, 'sections', `${SECTION}.${extension}`);

  it('writes a complete record in the format of the workspace', async () => {
    await init('EN', 'asciidoc');

    const result = await addDecisionHandler({ ...DECISION, status: 'accepted' }, context);

    expect(result.data).toMatchObject({ id: 'ADR-001', number: 1, state: 'written', format: 'asciidoc' });
    expect(readFileSync(path('adoc'), 'utf-8').replace(/\d{4}-\d{2}-\d{2}/, 'DATE')).toContain(`== ADR-001: Use PostgreSQL

=== Status

Accepted (Date: DATE)

=== Context

Orders need transactions.

=== Decision

We store orders in PostgreSQL.

=== Consequences

*Positive:*

* ACID transactions

*Negative:*

* One more service to operate

=== Alternatives Considered

* *MongoDB*: the team has no experience with it
`);
  });

  it.each(SUPPORTED_LANGUAGE_CODES)('writes %s headings that arc42-check recognizes as complete', async language => {
    await init(language, 'markdown');

    await addDecisionHandler(DECISION, context);

    const content = readFileSync(path('md'), 'utf-8');
    expect(content).toContain(`### ${ADR_LABELS[language].context}`);
    expect(content).toContain(ADR_LABELS[language].statuses.proposed);
    const { data } = await arc42CheckHandler({ sections: [SECTION] }, context);
    expect(data.findings).toEqual([]);
  });

  it('replaces the examples of an untouched template', async () => {
    await init('EN', 'markdown');
    const { data } = await generateTemplateHandler({ section: SECTION }, context);
    await updateSectionHandler({ section: SECTION, content: data.template }, context);

    expect((await addDecisionHandler(DECISION, context)).data.id).toBe('ADR-001');
    expect(readFileSync(path('md'), 'utf-8')).not.toContain('[');
  });

  it.each(SUPPORTED_LANGUAGE_CODES.flatMap(language => [[language, 'asciidoc'], [language, 'markdown']]))(
    'starts with ADR-001 in an untouched %s template (%s)', async (language, format) => {
      await init(language, format);
      const { template } = (await generateTemplateHandler({ section: SECTION, include: 'template' }, context)).data;
      await updateSectionHandler({ section: SECTION, content: template }, context);

      expect((await addDecisionHandler(DECISION, context)).data.id).toBe('ADR-001');
    });

  it('continues number, digits, and heading level behind the last record', async () => {
    await init('EN', 'markdown');
    writeFileSync(path('md'), [
      '# Architecture Decisions', '## Log', '### ADR-0007: Use Java', 'Old.', '### ADR-0003: Use Git', 'Older.',
      '## Rejected ideas', 'Blockchain.', ''
    ].join('\n\n'));

    const result = await addDecisionHandler(DECISION, context);

    expect(result.data.id).toBe('ADR-0008');
    const content = readFileSync(path('md'), 'utf-8');
    expect(content).toContain('Older.\n\n### ADR-0008: Use PostgreSQL\n\n#### Status');
    expect(content.trimEnd().endsWith('## Rejected ideas\n\nBlockchain.')).toBe(true);
  });

  it('keeps an anchor with the heading it belongs to', async () => {
    await init('EN', 'asciidoc');
    writeFileSync(path('adoc'), '= Decisions\n\n== ADR-1: Use Git\n\nOld.\n\n[[rejected]]\n== Rejected ideas\n\nNone.\n');

    await addDecisionHandler(DECISION, context);

    const content = readFileSync(path('adoc'), 'utf-8');
    expect(content).toContain('Old.\n\n== ADR-2: Use PostgreSQL');
    expect(content).toContain('[[rejected]]\n== Rejected ideas\n\nNone.');
  });

  it('refuses incomplete decisions', async () => {
    await init('EN', 'markdown');

    expect((await addDecisionHandler({ ...DECISION, context: ' ', decision: undefined }, context)).message)
      .toContain('context, decision');
    const result = await addDecisionHandler(
      { ...DECISION, positiveConsequences: undefined, negativeConsequences: [] }, context
    );
    expect(result.success).toBe(false);
    expect(result.message).toContain('at least one consequence');
  });

  it('needs a workspace', async () => {
    expect((await addDecisionHandler(DECISION, context)).message).toContain('arc42-init');
  });
});
