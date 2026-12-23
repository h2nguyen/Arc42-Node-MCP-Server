import { join, resolve } from 'path';
import { describe, expect, it } from 'vitest';
import { parseCommandLine } from '../command-line.js';

describe('parseCommandLine', () => {
  const project = resolve('/project');

  it.each([
    [[], process.cwd(), 'arc42-docs'],
    [[''], process.cwd(), 'arc42-docs'],
    [['.'], process.cwd(), 'arc42-docs'],
    [[project], project, 'arc42-docs'],
    [[project, '--docs-folder', 'docs/architecture'], project, 'docs/architecture'],
    [['--docs-folder=./handbook/', project], project, 'handbook'],
    [[project, '--docs-folder', '.'], project, '.'],
    [[project, '--docs-folder', '..docs'], project, '..docs']
  ])('reads %j', (args, projectPath, folder) => {
    expect(parseCommandLine(args)).toEqual({ projectPath, workspaceRoot: join(projectPath, folder) });
  });

  it.each(['..', '../other', 'docs/../../other', resolve('/other'), '', ' '])('refuses the folder %j', folder => {
    expect(() => parseCommandLine([project, `--docs-folder=${folder}`])).toThrow('inside the project');
  });

  it.each([['--docs-folder'], ['--docs-dir', 'docs'], ['--unknown']])('refuses %s', (...args) => {
    expect(() => parseCommandLine([project, ...args])).toThrow(args[0]);
  });
});
