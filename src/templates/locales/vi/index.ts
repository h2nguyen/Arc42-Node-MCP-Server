/**
 * Vietnamese Language Strategy
 *
 * Implements the LanguageStrategy interface for Vietnamese (Tiếng Việt).
 * Provides Vietnamese section titles, descriptions, and templates in both Markdown and AsciiDoc formats.
 *
 * @module templates/locales/vi
 *
 * Design Patterns:
 * - Strategy Pattern: Concrete implementation for Vietnamese language
 * - Plugin Pattern: Format-specific templates are provided via plugins
 */

import { getSectionTitle, getSectionDescription } from './sections.js';
import {
  getTemplate as getTemplateMarkdown,
  getWorkflowGuide as getWorkflowGuideMarkdown,
  getReadmeContent as getReadmeContentMarkdown
} from './templates-markdown.js';
import {
  getTemplate as getTemplateAsciidoc,
  getWorkflowGuide as getWorkflowGuideAsciidoc,
  getReadmeContent as getReadmeContentAsciidoc
} from './templates-asciidoc.js';
import {
  createLanguageStrategy,
  createFormatPlugin,
  type FormatTemplatePlugin
} from '../language-strategy-factory.js';

/**
 * Vietnamese Markdown format plugin
 */
export const vietnameseMarkdownPlugin: FormatTemplatePlugin = createFormatPlugin(
  getTemplateMarkdown,
  getWorkflowGuideMarkdown,
  getReadmeContentMarkdown
);

/**
 * Vietnamese AsciiDoc format plugin
 */
export const vietnameseAsciidocPlugin: FormatTemplatePlugin = createFormatPlugin(
  getTemplateAsciidoc,
  getWorkflowGuideAsciidoc,
  getReadmeContentAsciidoc
);

/**
 * Vietnamese Language Strategy
 *
 * Provides Vietnamese translations for arc42 documentation.
 */
export const vietnameseStrategy = createLanguageStrategy({
  code: 'VI',
  name: 'Vietnamese',
  nativeName: 'Tiếng Việt',
  getSectionTitle,
  getSectionDescription,
  formatPlugins: {
    markdown: vietnameseMarkdownPlugin,
    asciidoc: vietnameseAsciidocPlugin
  }
});

// Re-export for convenience
export { getSectionTitle, getSectionDescription } from './sections.js';
export {
  getTemplate as getTemplateMarkdown,
  getWorkflowGuide as getWorkflowGuideMarkdown,
  getReadmeContent as getReadmeContentMarkdown
} from './templates-markdown.js';
export {
  getTemplate as getTemplateAsciidoc,
  getWorkflowGuide as getWorkflowGuideAsciidoc,
  getReadmeContent as getReadmeContentAsciidoc
} from './templates-asciidoc.js';
