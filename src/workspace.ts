/**
 * Workspace access shared by all tools: configuration, section files,
 * locking, atomic writes, revisions, and backups.
 */

import { createHash, randomUUID } from 'crypto';
import { existsSync, readdirSync, readFileSync, realpathSync } from 'fs';
import {
  access, chmod, constants, copyFile, link, mkdir, open, readFile, realpath, rename, rm, stat, utimes, writeFile
} from 'fs/promises';
import { basename, dirname, extname, isAbsolute, join, relative, sep } from 'path';
import { parse as parseYaml } from 'yaml';
import {
  DEFAULT_OUTPUT_FORMAT,
  normalizeOutputFormatCode,
  outputFormatFactory,
  type OutputFormatCode
} from './templates/formats/index.js';
import {
  isLanguageCode, SUPPORTED_LANGUAGE_CODES, templateProvider, type LanguageCode
} from './templates/locales/index.js';
import { PREVIOUS_SECTION_TITLES } from './templates/previous-templates/index.js';
import { ARC42_SECTIONS, type Arc42Section, type ToolContext, type ToolResponse } from './types.js';

/** Where arc42-init creates the documentation unless told otherwise */
export const DEFAULT_DOCS_FOLDER = 'arc42-docs';
/** Where the tools find documentation by themselves. No folder contains another one. */
export const KNOWN_DOCS_FOLDERS = [
  DEFAULT_DOCS_FOLDER, 'arc42', 'docs/arc42', 'docs/arc42-docs', 'docs/architecture', 'architecture'
] as const;
const BACKUP_DIR = '.backup';
/** Marks a backup whose re-initialization has not finished */
const INCOMPLETE_MARKER = '.incomplete';
/** A holder refreshes its lock, so an old lock belongs to a crashed or suspended process. */
const LOCK_STALE_MS = 10_000;
const LOCK_REFRESH_MS = 2_500;
const LOCK_TIMEOUT_MS = 15_000;
const LOCK_RETRY_MS = 20;

export const DEFAULT_LANGUAGE: LanguageCode = 'EN';

export interface WorkspaceConfig {
  projectName: string;
  language: LanguageCode;
  format: OutputFormatCode;
  /** Whether config.yaml named the format (as opposed to detection or default) */
  formatConfigured: boolean;
  /** What is wrong with config.yaml, if anything */
  problem?: string;
}

export interface Workspace {
  projectPath: string;
  root: string;
  sectionsDir: string;
  config: WorkspaceConfig;
  /** More arc42 documentation in the project, which the tools do not use */
  others: string[];
}

export interface SectionFile {
  path: string;
  format: OutputFormatCode;
}

interface WorkspaceLocation {
  /** Links must not lead out of this folder */
  projectPath: string;
  /** The workspace folder; it may not exist yet */
  root: string;
  /** Whether the folder was found although neither the call nor the server names it */
  detected: boolean;
  others: string[];
}

export type Result<T> = { ok: true; value: T } | { ok: false; response: ToolResponse };

const FORMATS: ReadonlyArray<{ ext: string; format: OutputFormatCode }> = [
  { ext: '.adoc', format: 'asciidoc' },
  { ext: '.md', format: 'markdown' }
];

const SECTION_FILES = FORMATS.flatMap(({ ext }) => ARC42_SECTIONS.map(section => join('sections', section + ext)));
/** Files of arc42-init whose names are common enough to belong to somebody else */
const DOCUMENT_FILES = FORMATS.flatMap(({ ext }) => [`README${ext}`, `arc42-documentation${ext}`]);
/** Files that arc42-init creates, relative to the workspace, in all formats. */
const GENERATED_FILES = ['config.yaml', ...DOCUMENT_FILES, ...SECTION_FILES];

function failure(message: string): { ok: false; response: ToolResponse } {
  return { ok: false, response: { success: false, message } };
}

/** Locate the workspace of the project, or of an optional targetFolder. */
export function locateWorkspace(context: ToolContext, targetFolder?: string): Result<WorkspaceLocation> {
  const located = resolveLocation(context, targetFolder);
  return located.ok ? refuseLinkOutside(context, located.value) : located;
}

/** Locate the folder for arc42-init: an existing workspace, or where to create one. */
export function locateNewWorkspace(
  context: ToolContext,
  targetFolder?: string,
  docsFolder?: string
): Result<WorkspaceLocation> {
  if (docsFolder === undefined) return locateWorkspace(context, targetFolder);
  if (!(KNOWN_DOCS_FOLDERS as readonly string[]).includes(docsFolder)) {
    return failure(
      `docsFolder must be one of ${KNOWN_DOCS_FOLDERS.join(', ')}, because the tools find the documentation there again. ` +
      'For any other folder, the user starts the server with --docs-folder.'
    );
  }
  const located = resolveLocation(context, targetFolder);
  if (!located.ok) return located;
  const { root: existing } = located.value;
  if (existing === targetFolder && isInitialized(existing)) {
    return failure(`${existing} is a documentation folder already. Leave out docsFolder to work with it.`);
  }
  const projectPath = targetFolder || context.projectPath;
  const root = join(projectPath, docsFolder);
  if (isInitialized(existing) && (!existsSync(root) || distinctFolders([existing, root]).length > 1)) {
    return failure(
      `The project already has a workspace at ${existing}, so nothing was created in ${root}. ` +
      'Work with the existing one. If the user wants it in the other folder, they can move it: the tools find it there.'
    );
  }
  return refuseLinkOutside(context, { projectPath, root, detected: false, others: [] });
}

function refuseLinkOutside(context: ToolContext, location: WorkspaceLocation): Result<WorkspaceLocation> {
  const { root } = location;
  // A targetFolder may lead through a link in the project of the server. Server 3.0
  // accepts that for arc42-docs, so a refusal there could break existing projects.
  const projectPath = basename(root) !== DEFAULT_DOCS_FOLDER && isBehindLinkOutside(context.projectPath, root)
    ? context.projectPath
    : location.projectPath;
  const escape = findLinkOutside(projectPath, root);
  if (!escape) return { ok: true, value: location };
  const { path, target } = escape;
  let advice = 'Ask the user to replace the link with a file or folder of the project. ' +
    'If the target belongs to the project, the user can also start the server for the project with --docs-folder.';
  if (path === root && isInitialized(target)) {
    advice = `If the user wants to work there, pass ${target} as targetFolder.`;
  } else if (path === root && basename(target) === DEFAULT_DOCS_FOLDER) {
    advice = `If the user wants to work there, pass ${dirname(target)} as targetFolder, and to arc42-init also "${DEFAULT_DOCS_FOLDER}" as docsFolder.`;
  }
  return failure(
    `${path} is a link to ${target}, which is outside the project (${projectPath}), so nothing was read or written. ${advice}`
  );
}

/**
 * A cloned project may contain links that somebody else placed there. Without
 * this check they would lead the tools to any file the user can access.
 */
function findLinkOutside(projectPath: string, root: string): { path: string; target: string } | undefined {
  if (!existsSync(projectPath)) return undefined;
  const project = realpathSync.native(projectPath);
  // The folder may not exist yet, but be about to be created behind a link.
  const parent = closestExisting(dirname(root));
  const paths = ['', 'sections', 'images', BACKUP_DIR, join(BACKUP_DIR, 'sections'), ...GENERATED_FILES]
    .map(name => join(root, name));
  for (const path of root === projectPath ? paths : [...paths, parent]) {
    if (!existsSync(path)) continue;
    const target = realpathSync.native(path);
    if (!isInside(project, target)) return { path, target };
  }
  return undefined;
}

function closestExisting(path: string): string {
  while (!existsSync(path)) path = dirname(path);
  return path;
}

/**
 * Whether a path goes through a project and leaves it behind a link. Compares
 * real paths, because a client may spell the path of the project in another way.
 */
function isBehindLinkOutside(projectPath: string, path: string): boolean {
  if (!existsSync(projectPath)) return false;
  const project = realpathSync.native(projectPath);
  let folder = closestExisting(path);
  if (isInside(project, realpathSync.native(folder))) return false;
  while (folder !== dirname(folder)) {
    folder = dirname(folder);
    if (realpathSync.native(folder) === project) return true;
  }
  return false;
}

export function isInside(base: string, path: string): boolean {
  const route = relative(base, path);
  return route !== '..' && !route.startsWith(`..${sep}`) && !isAbsolute(route);
}

function resolveLocation(context: ToolContext, targetFolder?: string): Result<WorkspaceLocation> {
  if (targetFolder && !isAbsolute(targetFolder)) {
    return failure(`targetFolder must be an absolute path, got "${targetFolder}".`);
  }
  const projectPath = targetFolder || context.projectPath;
  const preferred = join(projectPath, relative(context.projectPath, context.workspaceRoot));
  const isInProject = (folder: string) => isInside(realpathSync.native(projectPath), realpathSync.native(folder));
  const known = [...KNOWN_DOCS_FOLDERS.map(folder => join(projectPath, folder)), projectPath].filter(hasSections);
  const besides = (root: string) => distinctFolders([root, ...known]).slice(1).filter(isInProject);
  if (targetFolder && isDocsFolder(targetFolder, preferred)) {
    const boundary = boundaryOf(targetFolder, context.projectPath);
    return { ok: true, value: { projectPath: boundary, root: targetFolder, detected: false, others: besides(targetFolder) } };
  }
  if (isInitialized(preferred)) {
    return { ok: true, value: { projectPath, root: preferred, detected: false, others: besides(preferred) } };
  }
  const folders = distinctFolders(known);
  const usable = folders.filter(isInProject);
  if (usable.length > 1) {
    return failure(
      `There are several arc42 workspaces in the project: ${usable.join(', ')}. ` +
      'Ask the user which one to use, and pass that folder as targetFolder.'
    );
  }
  // A folder outside the project is not used, but the user should hear about it.
  const root = usable[0] ?? folders[0];
  return { ok: true, value: { projectPath, root: root ?? preferred, detected: root !== undefined, others: [] } };
}

/** Whether targetFolder is the documentation folder itself instead of the project. */
function isDocsFolder(targetFolder: string, preferred: string): boolean {
  if (basename(targetFolder) === DEFAULT_DOCS_FOLDER && existsSync(join(targetFolder, 'config.yaml'))) return true;
  // A project may have section files of its own next to its workspace.
  return isInitialized(targetFolder) && (preferred === targetFolder || !isInitialized(preferred));
}

/** The folder that links must not leave if targetFolder is the documentation folder itself. */
function boundaryOf(targetFolder: string, serverProject: string): string {
  if (basename(targetFolder) !== DEFAULT_DOCS_FOLDER) return targetFolder;
  const isServerProject = existsSync(serverProject) && distinctFolders([serverProject, targetFolder]).length === 1;
  return isServerProject ? targetFolder : dirname(targetFolder);
}

/** Existing folders without those that are the same one behind a link. */
function distinctFolders(folders: string[]): string[] {
  const real = folders.map(folder => realpathSync.native(folder));
  return folders.filter((_, index) => real.indexOf(real[index]) === index);
}

/**
 * Whether a folder has arc42 documentation. Folders such as docs/ may have a
 * config.yaml or sections/ for other reasons, so only a section file counts.
 */
function hasSections(root: string): boolean {
  return SECTION_FILES.some(name => existsSync(join(root, name)));
}

/** Whether a folder is a workspace. The name arc42-docs is evidence enough without section files. */
export function isInitialized(root: string): boolean {
  return hasSections(root) || (
    basename(root) === DEFAULT_DOCS_FOLDER &&
    (existsSync(join(root, 'config.yaml')) || existsSync(join(root, 'sections')))
  );
}

/**
 * Whether there is nothing that somebody configured or wrote. This is also true
 * after a first arc42-init that failed, because it writes config.yaml last.
 */
export function canInitialize(root: string): boolean {
  return !existsSync(join(root, 'config.yaml')) && ARC42_SECTIONS.every(section =>
    FORMATS.every(({ ext, format }) => {
      const path = join(root, 'sections', section + ext);
      return !existsSync(path) || isStubFile(section, { path, format });
    }));
}

/** Open an initialized workspace, or explain how to get one. */
export function openWorkspace(context: ToolContext, targetFolder?: string): Result<Workspace> {
  const located = locateWorkspace(context, targetFolder);
  if (!located.ok) return located;
  const { projectPath, root, others } = located.value;
  if (!isInitialized(root)) {
    return failure(
      `arc42 workspace not initialized: there is no section file, such as sections/${ARC42_SECTIONS[0]}.adoc or .md, ` +
      `in ${root}, nor in ${projectPath} itself or its folders ${KNOWN_DOCS_FOLDERS.join(', ')}. ` +
      'If the documentation is in another folder, pass that folder as targetFolder. Otherwise run arc42-init first.'
    );
  }
  return {
    ok: true,
    value: { projectPath, root, sectionsDir: join(root, 'sections'), config: readConfig(root), others }
  };
}

/**
 * Language and format for tools that also work without a workspace:
 * explicit argument first, then the workspace configuration, then the defaults.
 */
export function resolveDefaults(
  context: ToolContext,
  targetFolder?: string
): Result<Pick<WorkspaceConfig, 'language' | 'format'>> {
  const located = locateWorkspace(context, targetFolder);
  if (!located.ok) return located;
  return { ok: true, value: readConfig(located.value.root) };
}

export function readConfig(root: string): WorkspaceConfig {
  const problems: string[] = [];
  let raw: Record<string, unknown> = {};
  const path = join(root, 'config.yaml');

  if (existsSync(path)) {
    const text = readFileSync(path, 'utf-8');
    try {
      const parsed: unknown = parseYaml(text);
      if (parsed && typeof parsed === 'object') raw = parsed as Record<string, unknown>;
    } catch {
      problems.push('config.yaml is not valid YAML; quote projectName if it contains ":" or "#"');
      // Server 2.x wrote project names unquoted. Keep honouring the other settings.
      for (const [, key, value] of text.matchAll(/^(projectName|language|format):[ \t]*(.+)$/gm)) {
        raw[key] = value.trim();
      }
    }
  } else if (existsSync(join(root, 'sections'))) {
    problems.push('config.yaml is missing, so project name, language, and format are unknown; create it with these three settings');
  }
  const interrupted = interruptedBackups(root);
  if (interrupted.length > 0) {
    problems.push(
      `arc42-init did not finish. The previous files are in ${interrupted.join(' and ')}; ` +
      `restore what is missing, then delete ${INCOMPLETE_MARKER} there`
    );
  }

  let language = DEFAULT_LANGUAGE;
  if (raw.language !== undefined && raw.language !== null) {
    const code = String(raw.language).trim().toUpperCase();
    if (isLanguageCode(code)) language = code;
    else problems.push(`config.yaml names the unsupported language "${raw.language}"; using ${DEFAULT_LANGUAGE}`);
  }

  let format: OutputFormatCode | undefined;
  if (raw.format !== undefined && raw.format !== null) {
    format = normalizeOutputFormatCode(String(raw.format)) ?? undefined;
    if (!format) problems.push(`config.yaml names the unsupported format "${raw.format}"`);
  }

  return {
    projectName: raw.projectName === undefined || raw.projectName === null ? '' : String(raw.projectName),
    language,
    format: format ?? detectFormat(root) ?? DEFAULT_OUTPUT_FORMAT,
    formatConfigured: format !== undefined,
    ...(problems.length > 0 && { problem: problems.join('. ') })
  };
}

function detectFormat(root: string): OutputFormatCode | undefined {
  for (const { ext, format } of FORMATS) {
    if (ARC42_SECTIONS.some(section => existsSync(join(root, 'sections', section + ext)))) return format;
  }
  return undefined;
}

/** All files of a section; more than one means both formats are present. */
export function sectionCandidates(workspace: Workspace, section: Arc42Section): SectionFile[] {
  return FORMATS
    .map(({ ext, format }) => ({ path: join(workspace.sectionsDir, section + ext), format }))
    .filter(file => existsSync(file.path));
}

export function findSectionFile(workspace: Workspace, section: Arc42Section): SectionFile | undefined {
  const candidates = sectionCandidates(workspace, section);
  if (candidates.length < 2) return candidates[0];
  // Server 2.x kept writing to the old file after a format change, so the
  // configured format only wins if it does not hide written content.
  const configured = candidates.find(file => file.format === workspace.config.format) ?? candidates[0];
  const other = candidates.find(file => file !== configured)!;
  const hidesContent = isStubFile(section, configured) && !isStubFile(section, other);
  return hidesContent ? other : configured;
}

function isStubFile(section: Arc42Section, file: SectionFile): boolean {
  return isSectionStub(readFileSync(file.path, 'utf-8'), section, file.format);
}

/** What an agent should know about a section besides its content. */
export function sectionWarnings(workspace: Workspace, section: Arc42Section, file: SectionFile): string[] {
  const other = sectionCandidates(workspace, section).find(candidate => candidate.path !== file.path);
  return [
    ...(other ? [`The section also exists as ${other.path}, which the tools ignore. Ask the user which file to delete`] : []),
    ...(workspace.config.problem ? [workspace.config.problem] : [])
  ];
}

/** The existing section file, or the path a new one should get. */
export function sectionFileForWriting(workspace: Workspace, section: Arc42Section): SectionFile {
  const existing = findSectionFile(workspace, section);
  if (existing) return existing;
  const { format } = workspace.config;
  const filename = outputFormatFactory.create(format).getSectionFilename(section);
  return { path: join(workspace.sectionsDir, filename), format };
}

/** The content of a new section file: title and description, nothing to keep. */
export function sectionStub(
  section: Arc42Section,
  language: LanguageCode,
  format: OutputFormatCode,
  title = templateProvider.getSectionMetadata(section, language).title
): string {
  const { description } = templateProvider.getSectionMetadata(section, language);
  const heading = outputFormatFactory.create(format).formatHeading(title, 1);
  return format === 'asciidoc' ? `${heading}\n\n// ${description}\n` : `${heading}\n\n<!-- ${description} -->\n`;
}

/** Whether this is exactly what arc42-init of this or an earlier version created, in whatever language. */
export function isSectionStub(content: string, section: Arc42Section, format: OutputFormatCode): boolean {
  return SUPPORTED_LANGUAGE_CODES.some(language =>
    [undefined, PREVIOUS_SECTION_TITLES[section]?.[language]].some(title =>
      content === sectionStub(section, language, format, title)));
}

/** Short content hash; an agent passes it back to prove which version it read. */
export function revisionOf(content: string): string {
  return createHash('sha256').update(content).digest('hex').slice(0, 12);
}

// ---------------------------------------------------------------------------
// Locking and writing
// ---------------------------------------------------------------------------

const queues = new Map<string, Promise<unknown>>();
/** Lock files this process holds, with the token it wrote into them */
const held = new Map<string, string>();

function lockPathOf(sectionsDir: string, section: Arc42Section): string {
  return join(sectionsDir, `.${section}.lock`);
}

/**
 * Run a read-modify-write on a section exclusively. The action gets the
 * workspace as it is now, because arc42-init may have changed language and
 * format while this call waited for the lock.
 */
export function withSectionLock<T>(
  workspace: Workspace,
  section: Arc42Section,
  action: (current: Workspace) => Promise<T>
): Promise<T> {
  return withLock(
    lockPathOf(workspace.sectionsDir, section),
    () => action({ ...workspace, config: readConfig(workspace.root) })
  );
}

/** Hold the locks of all sections, always taken in the same order. */
export function withAllSectionLocks<T>(sectionsDir: string, action: () => Promise<T>): Promise<T> {
  return ARC42_SECTIONS.reduceRight<() => Promise<T>>(
    (inner, section) => () => withLock(lockPathOf(sectionsDir, section), inner),
    action
  )();
}

/**
 * The queue orders calls inside this process; the lock file covers other
 * server processes, because several clients may run their own server on the
 * same workspace.
 */
async function withLock<T>(lockPath: string, action: () => Promise<T>): Promise<T> {
  const previous = queues.get(lockPath) ?? Promise.resolve();
  const run = previous.catch(() => undefined).then(async () => {
    const release = await acquireLock(lockPath);
    try {
      return await action();
    } finally {
      await release();
    }
  });
  queues.set(lockPath, run);
  try {
    return await run;
  } finally {
    if (queues.get(lockPath) === run) queues.delete(lockPath);
  }
}

async function acquireLock(lockPath: string): Promise<() => Promise<void>> {
  await mkdir(dirname(lockPath), { recursive: true });
  const token = `${process.pid}-${randomUUID()}`;
  const deadline = Date.now() + LOCK_TIMEOUT_MS;

  for (;;) {
    try {
      const handle = await open(lockPath, 'wx');
      try {
        await handle.writeFile(token);
      } finally {
        await handle.close();
      }
      held.set(lockPath, token);
      const refresh = setInterval(() => {
        const now = new Date();
        utimes(lockPath, now, now).catch(() => undefined);
      }, LOCK_REFRESH_MS);
      refresh.unref();
      return async () => {
        clearInterval(refresh);
        held.delete(lockPath);
        // Leave the lock alone if another process has taken it over.
        if ((await readIfExists(lockPath)) === token) await rm(lockPath, { force: true });
      };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    }
    await removeStaleLock(lockPath);
    if (Date.now() > deadline) {
      throw new Error(`Another process is writing this section (${lockPath}). Try again.`);
    }
    await new Promise(resolve => setTimeout(resolve, LOCK_RETRY_MS));
  }
}

async function removeStaleLock(lockPath: string): Promise<void> {
  const owner = await readIfExists(lockPath);
  const info = await stat(lockPath).catch(() => undefined);
  if (owner === undefined || !info || Date.now() - info.mtimeMs < LOCK_STALE_MS) return;

  // Renaming is atomic, so only one process gets the stale file.
  const claimed = `${lockPath}.${randomUUID()}`;
  try {
    await rename(lockPath, claimed);
  } catch {
    return;
  }
  if ((await readIfExists(claimed)) !== owner) {
    // Somebody else replaced the stale lock in between: give theirs back.
    await link(claimed, lockPath).catch(() => undefined);
  }
  await rm(claimed, { force: true });
}

/** A suspended process may wake up after another one took over its lock. */
async function assertSectionLock(sectionsDir: string, section: Arc42Section): Promise<void> {
  const lockPath = lockPathOf(sectionsDir, section);
  const token = held.get(lockPath);
  if (token === undefined || (await readIfExists(lockPath)) !== token) {
    throw new Error(`Another process took over section ${section} in the meantime, so this change was not written. Read the section again and retry.`);
  }
}

export async function assertAllSectionLocks(sectionsDir: string): Promise<void> {
  for (const section of ARC42_SECTIONS) await assertSectionLock(sectionsDir, section);
}

async function readIfExists(path: string): Promise<string | undefined> {
  try {
    return await readFile(path, 'utf-8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
}

export const readSection = readIfExists;

/** Read a section that will be written back, or explain why that is not possible. */
export async function readSectionForWriting(path: string): Promise<string | undefined> {
  const bytes = await readFile(path).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return undefined;
    throw error;
  });
  if (!bytes) return undefined;
  await access(path, constants.W_OK);
  try {
    return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw new Error(`${path} is not encoded in UTF-8, so nothing was written. Convert the file to UTF-8 first.`);
  }
}

/** Write a section while holding its lock. A linked section is written through the link. */
export async function writeSection(
  workspace: Workspace,
  section: Arc42Section,
  path: string,
  content: string
): Promise<void> {
  const target = await realpath(path).catch(() => path);
  await writeFileAtomic(target, content, () => assertSectionLock(workspace.sectionsDir, section));
}

/** Replace a file in one step, so readers and crashes never see half a file. */
export async function writeFileAtomic(
  path: string,
  content: string,
  beforeReplace?: () => Promise<void>
): Promise<void> {
  const existing = await stat(path).catch(() => undefined);
  // Renaming would silently replace a read-only file.
  if (existing) await access(path, constants.W_OK);
  const mode = existing && existing.mode & 0o777;
  const temporary = join(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, content, { mode });
    // The umask may have removed permissions that the old file had.
    if (mode !== undefined) await chmod(temporary, mode);
    await beforeReplace?.();
    await rename(temporary, path);
  } catch (error) {
    await rm(temporary, { force: true });
    throw error;
  }
}

// ---------------------------------------------------------------------------
// Backups
// ---------------------------------------------------------------------------

async function backupDirectory(root: string, ...parts: string[]): Promise<string> {
  const base = join(root, BACKUP_DIR);
  await mkdir(base, { recursive: true });
  // The flag keeps an existing file and does not follow a link.
  await writeFile(join(base, '.gitignore'), '*\n', { flag: 'wx' }).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== 'EEXIST') throw error;
  });
  const directory = join(base, ...parts);
  await mkdir(directory, { recursive: true });
  return directory;
}

function timestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

/** Keep a copy of the current section file. Backups are never deleted. */
export async function backupSection(workspace: Workspace, section: Arc42Section, file: SectionFile): Promise<string> {
  const directory = await backupDirectory(workspace.root, 'sections');
  const path = join(directory, `${section}.${timestamp()}-${randomUUID().slice(0, 4)}${extname(file.path)}`);
  await copyFile(file.path, path);
  return path;
}

export interface WorkspaceBackup {
  path: string;
  /** Backed up files, relative to the workspace */
  files: string[];
}

/** README and main document that somebody else wrote. */
export function foreignDocuments(root: string, isGenerated: (content: string) => boolean): string[] {
  return DOCUMENT_FILES.filter(name =>
    existsSync(join(root, name)) && !isGenerated(readFileSync(join(root, name), 'utf-8')));
}

/**
 * Copy everything arc42-init generates, except for files it keeps. The originals
 * stay in place until they are replaced, so an interrupted re-initialization
 * leaves no gaps.
 */
export async function backupWorkspace(root: string, keep: string[]): Promise<WorkspaceBackup | undefined> {
  const files = GENERATED_FILES.filter(name => !keep.includes(name) && existsSync(join(root, name)));
  if (files.length === 0) return undefined;

  // Find out before the first change whether all files can be replaced.
  for (const name of files) await access(join(root, name), constants.W_OK);
  const path = await backupDirectory(root, `init-${timestamp()}`);
  await writeFile(join(path, INCOMPLETE_MARKER), '');
  await mkdir(join(path, 'sections'), { recursive: true });
  for (const name of files) await copyFile(join(root, name), join(path, name));
  return { path, files };
}

/** Copy a file again right before it changes: an editor may have saved it since. */
export async function refreshBackup(root: string, backup: WorkspaceBackup, name: string): Promise<void> {
  if (backup.files.includes(name)) await copyFile(join(root, name), join(backup.path, name));
}

export async function completeBackup(backup: WorkspaceBackup): Promise<void> {
  await rm(join(backup.path, INCOMPLETE_MARKER), { force: true });
}

function interruptedBackups(root: string): string[] {
  const base = join(root, BACKUP_DIR);
  if (!existsSync(base)) return [];
  return readdirSync(base).map(name => join(base, name)).filter(path => existsSync(join(path, INCOMPLETE_MARKER)));
}
