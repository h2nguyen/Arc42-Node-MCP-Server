import { mkdir, rm } from 'fs/promises';
import { join } from 'path';
import { stringify as stringifyYaml } from 'yaml';
import { z } from 'zod';
import {
  DEFAULT_OUTPUT_FORMAT,
  getArc42ReferenceConfig,
  getArc42ReferenceString,
  normalizeOutputFormatCode,
  outputFormatFactory,
  SUPPORTED_OUTPUT_FORMAT_CODES,
  templateProvider,
  type LanguageCode,
  type OutputFormatStrategy
} from '../templates/index.js';
import { ARC42_SECTIONS, getErrorMessage, type ToolContext, type ToolResponse } from '../types.js';
import {
  assertAllSectionLocks,
  backupWorkspace,
  canInitialize,
  completeBackup,
  DEFAULT_LANGUAGE,
  foreignDocuments,
  isInitialized,
  KNOWN_DOCS_FOLDERS,
  locateNewWorkspace,
  readConfig,
  refreshBackup,
  sectionStub,
  withAllSectionLocks,
  writeFileAtomic
} from '../workspace.js';
import { resolveLanguage } from './language.js';
import { formatSchema, languageSchema, responseSchema } from './schemas.js';

export const arc42InitInputSchema = {
  projectName: z.string().describe('Name of the project being documented'),
  language: languageSchema.optional().default(DEFAULT_LANGUAGE).describe(
    'Language of the documentation: EN, DE, CZ (Czech), ES, FR, IT, NL, PT, RU, UKR (Ukrainian), ZH'
  ),
  format: formatSchema.optional().default(DEFAULT_OUTPUT_FORMAT).describe('markdown (md) or asciidoc (adoc)'),
  docsFolder: z.enum(KNOWN_DOCS_FOLDERS).optional().describe(
    'Folder to create in the project. Default: the one the server was started with, usually arc42-docs. The other tools find it by themselves. For any other folder, the user starts the server with --docs-folder <folder>.'
  ),
  force: z.boolean().optional().describe(
    'Start over although a workspace exists. OVERWRITES all sections; the previous files move to a backup folder.'
  ),
  targetFolder: z.string().optional().describe(
    'Absolute path of the project, not of the documentation folder in it: choose that with docsFolder. Default: the project the server was started for.'
  )
};

export const arc42InitDescription = `Initialize the arc42 documentation workspace: creates a folder (arc42-docs/ or docsFolder) with 12 section files, config.yaml, a README, and a main document that combines the sections.

Run it once per project. Ask the user for language and format if they are not obvious, because all other tools follow this choice. If a workspace exists already, use arc42-status instead. Use force=true only if the user explicitly wants to start over: it OVERWRITES all sections and moves the previous files to .backup/ in the documentation folder.`;

export const arc42InitOutputSchema = responseSchema({
  workspaceRoot: z.string(),
  projectName: z.string(),
  language: z.string(),
  format: z.enum(['markdown', 'asciidoc']),
  sectionsCreated: z.number(),
  arc42Template: z.string(),
  backupPath: z.string().optional(),
  warnings: z.array(z.string()).optional()
});

export async function arc42InitHandler(
  args: Record<string, unknown>,
  context: ToolContext
): Promise<ToolResponse> {
  // A line break would split the document title and the headings built from it.
  const projectName = typeof args.projectName === 'string' ? args.projectName.trim().replace(/\s+/g, ' ') : '';
  if (!projectName) return { success: false, message: 'Project name is required' };

  const language = resolveLanguage(args.language, DEFAULT_LANGUAGE);
  if (typeof language !== 'string') return language;
  const format = args.format === undefined ? DEFAULT_OUTPUT_FORMAT : normalizeOutputFormatCode(String(args.format));
  if (!format) {
    return {
      success: false,
      message: `Invalid format: ${String(args.format)}. Supported formats: ${SUPPORTED_OUTPUT_FORMAT_CODES.join(', ')}`
    };
  }
  const formatStrategy = outputFormatFactory.create(format);

  const located = locateNewWorkspace(
    context,
    args.targetFolder as string | undefined,
    args.docsFolder as string | undefined
  );
  if (!located.ok) return located.response;
  const { root, detected } = located.value;
  const sectionsDir = join(root, 'sections');
  const initialized = isInitialized(root);
  const startOver = args.force === true && initialized;
  if (startOver && detected) {
    return {
      success: false,
      message: `Nothing was changed: the project has arc42 documentation at ${root}, which this call does not name. To start over there, pass this folder as targetFolder.`
    };
  }
  const alreadyExists = {
    success: false,
    message: `Workspace already exists at ${root}. See its state with arc42-status and write content with update-section. Use force=true only if the user explicitly wants to start over: it OVERWRITES all sections and moves the previous files to a backup.`
  };
  if (!startOver && !canInitialize(root)) {
    return initialized ? alreadyExists : {
      success: false,
      message: `Nothing was created: ${join(root, 'config.yaml')} exists, but there are no arc42 sections, so the file may belong to something else. Ask the user to move it or to choose another docsFolder.`
    };
  }

  let backupPath: string | undefined;
  try {
    return await withAllSectionLocks(sectionsDir, async () => {
      // Another client may have created the workspace while this call waited.
      if (!startOver && !canInitialize(root)) return alreadyExists;
      await mkdir(join(root, 'images'), { recursive: true });
      const kept = foreignDocuments(root, isGeneratedDocument);
      const backup = await backupWorkspace(root, kept);
      backupPath = backup?.path;

      const settings = stringifyYaml({
        projectName,
        version: '1.0.0',
        created: new Date().toISOString(),
        format,
        language
      });
      // The configuration comes last: until then, the old files stay in use.
      const written = new Set<string>();
      const beforeChange = async (name: string) => {
        // This process may have been suspended, and another one may have written since.
        await assertAllSectionLocks(sectionsDir);
        if (backup) await refreshBackup(root, backup, name);
      };
      const write = async (name: string, content: string) => {
        if (kept.includes(name)) return;
        await writeFileAtomic(join(root, name), content, () => beforeChange(name));
        written.add(name);
      };
      await write(formatStrategy.getReadmeFilename(), getReadmeContent(projectName, formatStrategy));
      await write(
        `arc42-documentation${formatStrategy.fileExtension}`,
        getMainTemplateContent(projectName, language, formatStrategy)
      );
      for (const section of ARC42_SECTIONS) {
        await write(join('sections', formatStrategy.getSectionFilename(section)), sectionStub(section, language, format));
      }
      await write(
        'config.yaml',
        `# arc42 Documentation Configuration\n${settings}\n# Version of the arc42 template this documentation is based on.\n${stringifyYaml(getArc42ReferenceConfig(language))}`
      );
      for (const name of backup?.files ?? []) {
        if (written.has(name)) continue;
        await beforeChange(name);
        await rm(join(root, name));
      }
      if (backup) await completeBackup(backup);
      const { problem } = readConfig(root);
      const warnings = [
        ...(kept.length > 0 ? [`These files are not from arc42-init, or were edited since, and were left as they are: ${kept.join(', ')}. Check whether they fit the new sections`] : []),
        ...(problem ? [problem] : [])
      ];

      return {
        success: true,
        message: `arc42 workspace initialized successfully for project: ${projectName} (language: ${language}, format: ${format})`,
        data: {
          workspaceRoot: root,
          projectName,
          language,
          format,
          sectionsCreated: ARC42_SECTIONS.length,
          arc42Template: getArc42ReferenceString(language),
          ...(backupPath && { backupPath }),
          ...(warnings.length > 0 && { warnings })
        },
        nextSteps: ['Start with section 01_introduction_and_goals: get its template and guidance with generate-template']
      };
    });
  } catch (error: unknown) {
    const recovery = backupPath ? ` The workspace may be incomplete. All previous files are in ${backupPath}` : '';
    return { success: false, message: `Failed to initialize workspace: ${getErrorMessage(error).replace(/\.$/, '')}.${recovery}` };
  }
}

const MAIN_INTRO = ['This document describes the architecture of ', ' following the arc42 template.'] as const;
/** The file list in the README. Server 2.0 translated the text, but not the names. */
const README_FILES =
  /^[*-] `?sections\/`? .*\r?\n[*-] `?images\/`? .*\r?\n(?:[*-] `?arc42-\S+ .*\r?\n)?[*-] `?config\.yaml`? /m;

/** Whether arc42-init of this or an earlier version wrote this README or main document. */
export function isGeneratedDocument(content: string): boolean {
  const [start, end] = MAIN_INTRO;
  return README_FILES.test(content) ||
    content.split(/\r?\n/).some(line => line.startsWith(start) && line.endsWith(end));
}

/**
 * Generate README content using the format strategy
 */
function getReadmeContent(
  projectName: string,
  formatStrategy: OutputFormatStrategy
): string {
  const ext = formatStrategy.fileExtension;

  const heading = formatStrategy.formatHeading(`${projectName} - Architecture Documentation`, 1);
  const structureHeading = formatStrategy.formatHeading('Structure', 2);
  const sectionsHeading = formatStrategy.formatHeading('The 12 arc42 Sections', 2);
  const gettingStartedHeading = formatStrategy.formatHeading('Getting Started', 2);
  const generatingHeading = formatStrategy.formatHeading('Generating Documentation', 2);
  const resourcesHeading = formatStrategy.formatHeading('Resources', 2);

  const structureList = formatStrategy.formatUnorderedList([
    `sections/ - Individual section files (12 sections)`,
    `images/ - Diagrams and images`,
    `arc42-documentation${ext} - Main combined documentation`,
    `config.yaml - Configuration`
  ]);

  const sectionsList = formatStrategy.formatOrderedList([
    `${formatStrategy.formatBold('Introduction and Goals')} - Requirements, quality goals, stakeholders`,
    `${formatStrategy.formatBold('Architecture Constraints')} - Technical and organizational constraints`,
    `${formatStrategy.formatBold('Context and Scope')} - Business and technical context`,
    `${formatStrategy.formatBold('Solution Strategy')} - Fundamental decisions and strategies`,
    `${formatStrategy.formatBold('Building Block View')} - Static decomposition`,
    `${formatStrategy.formatBold('Runtime View')} - Dynamic behavior`,
    `${formatStrategy.formatBold('Deployment View')} - Infrastructure and deployment`,
    `${formatStrategy.formatBold('Cross-cutting Concepts')} - Overall regulations and approaches`,
    `${formatStrategy.formatBold('Architecture Decisions')} - Important decisions (ADRs)`,
    `${formatStrategy.formatBold('Quality Requirements')} - Quality requirements and scenarios`,
    `${formatStrategy.formatBold('Risks and Technical Debt')} - Known problems and risks`,
    `${formatStrategy.formatBold('Glossary')} - Important terms`
  ]);

  const gettingStartedList = formatStrategy.formatOrderedList([
    'Start with Section 1: Introduction and Goals',
    'Work through sections iteratively',
    'Use diagrams to illustrate concepts',
    'Keep it focused on decisions, not implementation details'
  ]);

  const toolsList = formatStrategy.formatUnorderedList([
    `Check status: ${formatStrategy.formatInlineCode('arc42-status')}`,
    `Generate templates: ${formatStrategy.formatInlineCode('generate-template')}`,
    `Write and edit sections: ${formatStrategy.formatInlineCode('update-section')}, ${formatStrategy.formatInlineCode('edit-section')}`,
    `Record decisions: ${formatStrategy.formatInlineCode('add-decision')}`,
    `Find gaps: ${formatStrategy.formatInlineCode('arc42-check')}`
  ]);

  const resourcesList = formatStrategy.formatUnorderedList([
    formatStrategy.formatLink('arc42 Website', 'https://arc42.org/'),
    formatStrategy.formatLink('arc42 Documentation', 'https://docs.arc42.org/'),
    formatStrategy.formatLink('arc42 Examples', 'https://arc42.org/examples')
  ]);

  return `${heading}

This directory contains the architecture documentation for ${projectName}, following the arc42 template.

${structureHeading}

${structureList}

${sectionsHeading}

${sectionsList}

${gettingStartedHeading}

${gettingStartedList}

${generatingHeading}

Use the MCP tools to:

${toolsList}

${resourcesHeading}

${resourcesList}
`;
}

/**
 * Generate the main document. In AsciiDoc it includes the sections, so that
 * it renders as one document; Markdown has no include and gets a linked list.
 */
function getMainTemplateContent(
  projectName: string,
  language: LanguageCode,
  formatStrategy: OutputFormatStrategy
): string {
  const date = new Date().toISOString().split('T')[0];
  const heading = formatStrategy.formatHeading(`${projectName} - Architecture Documentation`, 1);
  const intro = MAIN_INTRO.join(projectName);
  const about = `${formatStrategy.formatHeading('About arc42', 2)}

arc42, the template for documentation of software and system architectures, was created by Dr. Gernot Starke and Dr. Peter Hruschka.

${formatStrategy.formatBold('Template Reference')}: ${getArc42ReferenceString(language)}

© We acknowledge that this document uses material from the arc42 architecture template, https://arc42.org. Created by Dr. Gernot Starke, Dr. Peter Hruschka and contributors.
`;
  const files = ARC42_SECTIONS.map(section => ({
    title: templateProvider.getSectionMetadata(section, language).title,
    path: `sections/${formatStrategy.getSectionFilename(section)}`
  }));

  if (formatStrategy.code === 'asciidoc') {
    // Attributes only take effect directly below the title.
    return `${heading}
:version: 1.0.0
:date: ${date}
:status: Draft
:lang: ${language.toLowerCase()}
:toc: left
:toc-title: Table of Contents
:toclevels: 2
:imagesdir: images

${intro}

${files.map(({ path }) => `include::${path}[leveloffset=+1]`).join('\n\n')}

${about}`;
  }

  return `${heading}

${formatStrategy.formatBold('Version')}: 1.0.0
${formatStrategy.formatBold('Date')}: ${date}
${formatStrategy.formatBold('Status')}: Draft
${formatStrategy.formatBold('Language')}: ${language}

${formatStrategy.formatHorizontalRule()}

${intro}

${formatStrategy.formatHeading('Table of Contents', 2)}

${files.map(({ title, path }, index) => `${index + 1}. ${formatStrategy.formatLink(title, path)}`).join('\n')}

${formatStrategy.formatHorizontalRule()}

${about}`;
}
