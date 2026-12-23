import { resolve } from 'path';
import { parseArgs } from 'util';
import type { ToolContext } from './types.js';
import { DEFAULT_DOCS_FOLDER, isInside } from './workspace.js';

/** Read `arc42-mcp [project] [--docs-folder <folder>]`. Throws if the arguments are not usable. */
export function parseCommandLine(args: string[]): ToolContext {
  const { values, positionals } = parseArgs({
    args,
    options: { 'docs-folder': { type: 'string' } },
    allowPositionals: true
  });
  const projectPath = resolve(positionals[0] || '.');
  const docsFolder = values['docs-folder'] ?? DEFAULT_DOCS_FOLDER;
  const workspaceRoot = resolve(projectPath, docsFolder);
  if (!docsFolder.trim() || !isInside(projectPath, workspaceRoot)) {
    throw new Error(`--docs-folder must be a folder inside the project, such as docs/architecture, got "${docsFolder}".`);
  }
  return { projectPath, workspaceRoot };
}
