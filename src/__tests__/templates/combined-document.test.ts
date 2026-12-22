/**
 * The AsciiDoc main document includes all sections. A line such as "[text]" at
 * the end of a section is a block attribute line in AsciiDoc: it applies to
 * whatever follows, which is the title of the next section.
 */

import { describe, expect, it } from 'vitest';
import { SUPPORTED_LANGUAGE_CODES, templateProvider } from '../../templates/index.js';
import { ARC42_SECTIONS } from '../../types.js';

describe.each(SUPPORTED_LANGUAGE_CODES)('AsciiDoc templates in the combined document (%s)', language => {
  it.each(ARC42_SECTIONS)('%s does not end with a block attribute line', section => {
    const lines = templateProvider.getTemplateForFormat(section, language, 'asciidoc').trimEnd().split('\n');

    expect(lines.at(-1)).not.toMatch(/^\[.*\]$/);
  });
});
