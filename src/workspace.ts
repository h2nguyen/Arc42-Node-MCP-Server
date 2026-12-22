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
import { ARC42_SECTIONS, type Arc42Section, type ToolContext, type ToolResponse } from './types.js';

const WORKSPACE_DIR = 'arc42-docs';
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
}

export interface SectionFile {
  path: string;
  format: OutputFormatCode;
}

interface WorkspaceLocation {
  projectPath: string;
  /** The workspace folder; it may not exist yet */
  root: string;
}

export type Result<T> = { ok: true; value: T } | { ok: false; response: ToolResponse };

const FORMATS: ReadonlyArray<{ ext: string; format: OutputFormatCode }> = [
  { ext: '.adoc', format: 'asciidoc' },
  { ext: '.md', format: 'markdown' }
];

/** Files that arc42-init creates, relative to the workspace, in all formats. */
const GENERATED_FILES = [
  'config.yaml',
  ...FORMATS.flatMap(({ ext }) => [
    `README${ext}`,
    `arc42-documentation${ext}`,
    ...ARC42_SECTIONS.map(section => join('sections', section + ext))
  ])
];

function failure(message: string): { ok: false; response: ToolResponse } {
  return { ok: false, response: { success: false, message } };
}

/** Locate the workspace directory for an optional targetFolder. */
export function locateWorkspace(context: ToolContext, targetFolder?: string): Result<WorkspaceLocation> {
  const located = resolveLocation(context, targetFolder);
  if (!located.ok) return located;
  const escape = findLinkOutside(located.value);
  if (!escape) return located;
  return failure(
    `${escape.path} is a link to ${escape.target}, which is outside the project, so nothing was read or written. ` +
    (escape.path === located.value.root
      ? `If the user wants to work there, pass the folder that contains the real ${WORKSPACE_DIR} folder as targetFolder.`
      : 'Ask the user to replace the link with a file or folder of the project.')
  );
}

/**
 * A cloned project may contain links that somebody else placed there. Without
 * this check they would lead the tools to any file the user can access.
 */
function findLinkOutside({ projectPath, root }: WorkspaceLocation): { path: string; target: string } | undefined {
  if (!existsSync(projectPath)) return undefined;
  const project = realpathSync.native(projectPath);
  for (const name of ['', 'sections', 'images', BACKUP_DIR, join(BACKUP_DIR, 'sections'), ...GENERATED_FILES]) {
    const path = join(root, name);
    if (!existsSync(path)) continue;
    const target = realpathSync.native(path);
    if (!isInside(project, target)) return { path, target };
  }
  return undefined;
}

function isInside(base: string, path: string): boolean {
  const route = relative(base, path);
  return route !== '..' && !route.startsWith(`..${sep}`) && !isAbsolute(route);
}

function resolveLocation(context: ToolContext, targetFolder?: string): Result<WorkspaceLocation> {
  if (!targetFolder) {
    return { ok: true, value: { projectPath: context.projectPath, root: context.workspaceRoot } };
  }
  if (!isAbsolute(targetFolder)) {
    return failure(`targetFolder must be an absolute path, got "${targetFolder}".`);
  }
  // Agents sometimes pass the workspace itself instead of the folder containing it.
  if (basename(targetFolder) === WORKSPACE_DIR && existsSync(join(targetFolder, 'config.yaml'))) {
    return { ok: true, value: { projectPath: dirname(targetFolder), root: targetFolder } };
  }
  return { ok: true, value: { projectPath: targetFolder, root: join(targetFolder, WORKSPACE_DIR) } };
}

export function isInitialized(root: string): boolean {
  return existsSync(join(root, 'config.yaml')) || existsSync(join(root, 'sections'));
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
  const { projectPath, root } = located.value;
  if (!isInitialized(root)) {
    return failure(`arc42 workspace not initialized at ${root}. Run arc42-init first.`);
  }
  return {
    ok: true,
    value: { projectPath, root, sectionsDir: join(root, 'sections'), config: readConfig(root) }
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

/** Whether a file is exactly what arc42-init created, in whatever language. */
function isStubFile(section: Arc42Section, file: SectionFile): boolean {
  const content = readFileSync(file.path, 'utf-8');
  return SUPPORTED_LANGUAGE_CODES.some(language => content === sectionStub(section, language, file.format));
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
export function sectionStub(section: Arc42Section, language: LanguageCode, format: OutputFormatCode): string {
  const { title, description } = templateProvider.getSectionMetadata(section, language);
  const heading = outputFormatFactory.create(format).formatHeading(title, 1);
  return format === 'asciidoc' ? `${heading}\n\n// ${description}\n` : `${heading}\n\n<!-- ${description} -->\n`;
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

/**
 * Copy everything arc42-init generates. The originals stay in place until they
 * are replaced, so an interrupted re-initialization leaves no gaps.
 */
export async function backupWorkspace(root: string): Promise<WorkspaceBackup | undefined> {
  const files = GENERATED_FILES.filter(name => existsSync(join(root, name)));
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
