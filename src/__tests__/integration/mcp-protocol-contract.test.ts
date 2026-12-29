/**
 * MCP Protocol Contract Tests
 *
 * Spawns the BUILT server (dist/index.js) and drives it over stdio JSON-RPC,
 * asserting the contracts documented in .claude/skills/arc42-docs-mcp/SKILL.md:
 *
 * 1. tools/list exposes exactly the 9 tools with format alias enums and defaults
 * 2. The "Starting Fresh" workflow works end-to-end with targetFolder
 * 3. Error paths return actionable recovery guidance
 *
 * The suite is skipped when dist/ has not been built yet (fresh clone) —
 * run `npm run build` first to include it.
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { spawn, spawnSync, type ChildProcess } from 'child_process';
import { existsSync, readdirSync, readFileSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import type { ToolResponse } from '../../types.js';
import { createTempDir } from '../fixtures/test-helpers.js';

const PROJECT_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const SERVER_ENTRY = join(PROJECT_ROOT, 'dist', 'index.js');

interface JsonRpcResponse {
  jsonrpc: '2.0';
  id?: number;
  result?: {
    tools?: Array<{
      name: string;
      title?: string;
      description?: string;
      annotations?: { readOnlyHint?: boolean; destructiveHint?: boolean };
      outputSchema?: Record<string, unknown>;
      inputSchema?: {
        properties?: Record<string, { enum?: string[]; default?: unknown }>;
        required?: string[];
      };
    }>;
    content?: Array<{ type: string; text: string }>;
    isError?: boolean;
  };
  error?: { code: number; message: string };
}

interface ToolCallResult {
  isError: boolean;
  protocolError?: { code: number; message: string };
  /** Parsed ToolResponse when the content text is JSON */
  payload?: ToolResponse;
  /** Raw content text (e.g., SDK validation errors are plain text) */
  rawText?: string;
}

/**
 * Minimal MCP client speaking JSON-RPC over the spawned server's stdio
 */
class McpTestClient {
  private child: ChildProcess;
  private buffer = '';
  private nextId = 0;
  private pending = new Map<number, (msg: JsonRpcResponse) => void>();

  constructor(...serverArgs: string[]) {
    // process.execPath guarantees the same Node version as the test runner
    this.child = spawn(process.execPath, [SERVER_ENTRY, ...serverArgs], {
      stdio: ['pipe', 'pipe', 'ignore']
    });
    this.child.stdout!.on('data', (chunk: Buffer) => {
      this.buffer += chunk.toString();
      let newlineIndex;
      while ((newlineIndex = this.buffer.indexOf('\n')) >= 0) {
        const line = this.buffer.slice(0, newlineIndex);
        this.buffer = this.buffer.slice(newlineIndex + 1);
        if (!line.trim()) continue;
        const msg = JSON.parse(line) as JsonRpcResponse;
        if (msg.id !== undefined && this.pending.has(msg.id)) {
          this.pending.get(msg.id)!(msg);
          this.pending.delete(msg.id);
        }
      }
    });
  }

  private request(method: string, params: Record<string, unknown>): Promise<JsonRpcResponse> {
    const id = ++this.nextId;
    return new Promise((resolve) => {
      this.pending.set(id, resolve);
      this.child.stdin!.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    });
  }

  async initialize(): Promise<void> {
    await this.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'contract-test', version: '0.0.0' }
    });
    this.child.stdin!.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
  }

  async listTools(): Promise<NonNullable<NonNullable<JsonRpcResponse['result']>['tools']>> {
    const res = await this.request('tools/list', {});
    return res.result!.tools!;
  }

  async callTool(name: string, args: Record<string, unknown>): Promise<ToolCallResult> {
    const res = await this.request('tools/call', { name, arguments: args });
    if (res.error) {
      return { isError: true, protocolError: res.error };
    }
    const text = res.result!.content![0].text;
    try {
      return { isError: res.result!.isError ?? false, payload: JSON.parse(text) as ToolResponse };
    } catch {
      return { isError: res.result!.isError ?? false, rawText: text };
    }
  }

  stop(): void {
    this.child.kill();
  }
}

describe.skipIf(!existsSync(SERVER_ENTRY))('MCP protocol contract (requires npm run build)', () => {
  let client: McpTestClient;
  let defaultWorkspace: { path: string; cleanup: () => void };
  let target: { path: string; cleanup: () => void };
  let uninitialized: { path: string; cleanup: () => void };

  beforeAll(async () => {
    defaultWorkspace = createTempDir('arc42-contract-default');
    target = createTempDir('arc42-contract-target');
    uninitialized = createTempDir('arc42-contract-void');
    client = new McpTestClient(defaultWorkspace.path);
    await client.initialize();
  }, 15000);

  afterAll(() => {
    client?.stop();
    defaultWorkspace?.cleanup();
    target?.cleanup();
    uninitialized?.cleanup();
  });

  describe('tools/list schema contract', () => {
    it('should expose exactly the 9 documented tools', async () => {
      const tools = await client.listTools();
      const names = tools.map(t => t.name).sort();
      expect(names).toEqual([
        'add-decision',
        'arc42-check',
        'arc42-init',
        'arc42-status',
        'arc42-workflow-guide',
        'edit-section',
        'generate-template',
        'get-section',
        'update-section'
      ]);
    });

    it('should tell clients which tools only read and which can overwrite', async () => {
      const tools = await client.listTools();
      const readOnly = tools.filter(t => t.annotations?.readOnlyHint).map(t => t.name).sort();
      const destructive = tools.filter(t => t.annotations?.destructiveHint).map(t => t.name).sort();
      expect(readOnly).toEqual([
        'arc42-check', 'arc42-status', 'arc42-workflow-guide', 'generate-template', 'get-section'
      ]);
      expect(destructive).toEqual(['arc42-init', 'edit-section', 'update-section']);
      expect(tools.every(t => t.title && t.outputSchema)).toBe(true);
    });

    it('should accept format aliases md/adoc in every format-bearing tool', async () => {
      const tools = await client.listTools();
      for (const name of ['arc42-workflow-guide', 'arc42-init', 'generate-template']) {
        const tool = tools.find(t => t.name === name)!;
        const formatEnum = tool.inputSchema?.properties?.format?.enum;
        expect(formatEnum, `${name} format enum`).toEqual(['markdown', 'asciidoc', 'md', 'adoc']);
      }
    });

    it('should declare asciidoc as the default only where no workspace exists yet', async () => {
      const tools = await client.listTools();
      const defaultOf = (name: string) => tools.find(t => t.name === name)!.inputSchema?.properties?.format?.default;
      expect(defaultOf('arc42-init')).toBe('asciidoc');
      // These follow config.yaml, so a default in the schema would be wrong.
      expect(defaultOf('arc42-workflow-guide')).toBeUndefined();
      expect(defaultOf('generate-template')).toBeUndefined();
    });

    it('should declare replace as the default update-section mode', async () => {
      const tools = await client.listTools();
      const updateSection = tools.find(t => t.name === 'update-section')!;
      expect(updateSection.inputSchema?.properties?.mode?.default).toBe('replace');
      expect(updateSection.inputSchema?.properties?.mode?.enum).toEqual(['replace', 'append']);
    });

    it('should warn about append mode for ADRs in the update-section description', async () => {
      const tools = await client.listTools();
      const updateSection = tools.find(t => t.name === 'update-section')!;
      expect(updateSection.description).toContain('append');
      expect(updateSection.description).toContain('OVERWRITES');
    });
  });

  describe('"Starting Fresh" workflow with targetFolder', () => {
    it('step 1: arc42-workflow-guide normalizes the md alias to markdown', async () => {
      const { isError, payload } = await client.callTool('arc42-workflow-guide', { format: 'md' });
      expect(isError).toBe(false);
      expect(payload!.success).toBe(true);
      expect(payload!.data.format).toBe('markdown');
      expect(payload!.data.guide.length).toBeGreaterThan(100);
      expect(payload!.data.initialized).toBe(false);
      expect(payload!.nextSteps!.length).toBeGreaterThan(0);
    });

    it('step 2: arc42-init with adoc alias creates the documented structure', async () => {
      const { isError, payload } = await client.callTool('arc42-init', {
        projectName: 'Contract Test Project',
        format: 'adoc',
        targetFolder: target.path
      });
      expect(isError).toBe(false);
      expect(payload!.success).toBe(true);
      expect(payload!.data.sectionsCreated).toBe(12);
      expect(payload!.data.workspaceRoot).toBe(join(target.path, 'arc42-docs'));

      // config carries the arc42 template reference
      const config = readFileSync(join(target.path, 'arc42-docs', 'config.yaml'), 'utf-8');
      expect(config).toMatch(/^arc42_template_version: \S+/m);
      expect(config).toMatch(/^arc42_template_date: \S+/m);
      expect(config).toMatch(/^arc42_template_commit: \S+/m);

      // created files match the SKILL.md structure tree for AsciiDoc
      const workspaceRoot = join(target.path, 'arc42-docs');
      expect(existsSync(join(workspaceRoot, 'README.adoc'))).toBe(true);
      expect(existsSync(join(workspaceRoot, 'arc42-documentation.adoc'))).toBe(true);
      expect(existsSync(join(workspaceRoot, 'config.yaml'))).toBe(true);
      expect(existsSync(join(workspaceRoot, 'images'))).toBe(true);
      const sectionFiles = readdirSync(join(workspaceRoot, 'sections')).filter(f => f.endsWith('.adoc'));
      expect(sectionFiles).toHaveLength(12);
    });

    it('step 3: arc42-status reports initialized state, language, and format', async () => {
      const { isError, payload } = await client.callTool('arc42-status', { targetFolder: target.path });
      expect(isError).toBe(false);
      const data = payload!.data;
      expect(data.projectName).toBe('Contract Test Project');
      expect(data.language).toBe('EN');
      expect(data.format).toBe('asciidoc');
      expect(data.sections['01_introduction_and_goals']).toEqual({ state: 'empty' });
      expect(data.progress).toEqual({ empty: 12 });
    });

    it('step 4: generate-template returns the section template with the arc42 guidance', async () => {
      const { isError, payload } = await client.callTool('generate-template', {
        section: '09_architecture_decisions',
        format: 'adoc'
      });
      expect(isError).toBe(false);
      expect(payload!.data.template).toMatch(/^= 9\. /);
      expect(payload!.data.guidance.length).toBeGreaterThan(200);
      expect(payload!.data.guidanceSource).toContain('arc42.org');
      expect(payload!.data.practicalGuidance.tipsSource).toContain('CC BY-SA 4.0');
    });

    it('step 5: update-section applies the replace default when mode is omitted', async () => {
      const { isError, payload } = await client.callTool('update-section', {
        section: '09_architecture_decisions',
        content: '== Architecture Decisions\n\n=== ADR-001: Use PostgreSQL\n\n*Status:* Accepted',
        targetFolder: target.path
      });
      expect(isError).toBe(false);
      expect(payload!.data.mode).toBe('replace');
      expect(payload!.data.format).toBe('asciidoc');
      expect(payload!.data.wordCount).toBeGreaterThan(0);
      expect(payload!.data.path).toBeTruthy();
    });

    it('step 5b: append mode preserves existing ADRs (ADR flow)', async () => {
      const { isError, payload } = await client.callTool('update-section', {
        section: '09_architecture_decisions',
        content: '=== ADR-002: Use Redis for caching\n\n*Status:* Accepted',
        mode: 'append',
        targetFolder: target.path
      });
      expect(isError).toBe(false);
      expect(payload!.data.mode).toBe('append');
    });

    it('step 6: get-section returns both ADRs with file metadata', async () => {
      const { isError, payload } = await client.callTool('get-section', {
        section: '09_architecture_decisions',
        targetFolder: target.path
      });
      expect(isError).toBe(false);
      expect(payload!.data.content).toContain('ADR-001');
      expect(payload!.data.content).toContain('ADR-002');
      expect(payload!.data.revision).toMatch(/^[0-9a-f]{12}$/);
      const metadata = payload!.data.metadata;
      expect(metadata.path).toBeTruthy();
      expect(metadata.lastModified).toBeTruthy();
      expect(metadata.wordCount).toBeGreaterThan(0);
      expect(metadata.size).toBeGreaterThan(0);
    });
  });

  describe('error paths give actionable recovery guidance', () => {
    it('re-init without force mentions arc42-status and warns force OVERWRITES', async () => {
      const { isError, payload } = await client.callTool('arc42-init', {
        projectName: 'Contract Test Project',
        targetFolder: target.path
      });
      expect(isError).toBe(true);
      expect(payload!.success).toBe(false);
      expect(payload!.message).toContain('already exists');
      expect(payload!.message).toContain('arc42-status');
      expect(payload!.message).toContain('OVERWRITES');
    });

    it('status on an uninitialized folder points to arc42-init', async () => {
      const { isError, payload } = await client.callTool('arc42-status', {
        targetFolder: uninitialized.path
      });
      expect(isError).toBe(true);
      expect(payload!.message).toContain('arc42-init');
    });

    it('get-section on a missing section file names both expected extensions', async () => {
      rmSync(join(target.path, 'arc42-docs', 'sections', '12_glossary.adoc'));
      const { isError, payload } = await client.callTool('get-section', {
        section: '12_glossary',
        targetFolder: target.path
      });
      expect(isError).toBe(true);
      expect(payload!.message).toContain('12_glossary.adoc');
      expect(payload!.message).toContain('12_glossary.md');
      expect(payload!.message).toContain('arc42-status');
      expect(payload!.message).toContain('update-section');
    });

    it('rejects an invalid format value through schema validation', async () => {
      const result = await client.callTool('generate-template', {
        section: '01_introduction_and_goals',
        format: 'docx'
      });
      const rejected = result.protocolError !== undefined ||
        (result.isError && /validation/i.test(result.rawText ?? ''));
      expect(rejected).toBe(true);
    });
  });

  describe('parameters', () => {
    it('rejects a misspelled parameter instead of ignoring it', async () => {
      const result = await client.callTool('update-section', {
        section: '12_glossary',
        content: 'x',
        expected_revision: 'abc',
        targetFolder: target.path
      });
      expect(result.isError).toBe(true);
      expect(result.rawText ?? result.protocolError?.message).toContain('expected_revision');
    });
  });

  describe('protocol revisions', () => {
    it.each([
      ['a client of the 2025 revisions', 'legacy', 'legacy'],
      ['a client of revision 2026-07-28', { pin: '2026-07-28' }, 'modern']
    ] as const)('serves %s', async (_, mode, era) => {
      const official = new Client({ name: 'contract-test', version: '0.0.0' }, { versionNegotiation: { mode } });
      await official.connect(new StdioClientTransport({
        command: process.execPath, args: [SERVER_ENTRY, target.path], stderr: 'ignore'
      }));
      try {
        expect(official.getProtocolEra()).toBe(era);
        expect(official.getInstructions()).toContain('arc42-status');
        // The client validates structuredContent against the output schema.
        const result = await official.callTool({ name: 'arc42-status', arguments: {} });
        expect(result.structuredContent).toMatchObject({
          success: true, data: { projectName: 'Contract Test Project' }
        });
      } finally {
        await official.close();
      }
    });
  });

  describe('documentation folder', () => {
    it('is created where --docs-folder says, and found again without the option', async () => {
      const project = createTempDir('arc42-contract-folder');
      const clients = [
        new McpTestClient(project.path, '--docs-folder', 'docs/architecture'),
        new McpTestClient(project.path)
      ];
      try {
        for (const each of clients) await each.initialize();
        const created = await clients[0].callTool('arc42-init', { projectName: 'Folder' });
        const status = await clients[1].callTool('arc42-status', {});

        expect(created.payload!.data.workspaceRoot).toBe(join(project.path, 'docs', 'architecture'));
        expect(status.payload!.data).toMatchObject({
          projectName: 'Folder', workspaceRoot: join(project.path, 'docs', 'architecture')
        });
      } finally {
        for (const each of clients) each.stop();
        project.cleanup();
      }
    });

    it('tells an agent how to get a folder that docsFolder does not offer', async () => {
      const init = (await client.listTools()).find(tool => tool.name === 'arc42-init')!;

      expect(JSON.stringify(init.inputSchema)).toContain('--docs-folder');
    });

    it('stops with a reason if the option is not usable', () => {
      const { status, stderr } = spawnSync(
        process.execPath, [SERVER_ENTRY, '.', '--docs-folder', '../other'], { encoding: 'utf-8', input: '' }
      );

      expect(status).toBe(1);
      expect(stderr).toContain('inside the project');
    });
  });

  describe('several server processes on one workspace', () => {
    it('keeps every entry that two clients write at the same time', async () => {
      const shared = createTempDir('arc42-contract-shared');
      const second = new McpTestClient(shared.path);
      await second.initialize();
      await second.callTool('arc42-init', { projectName: 'Shared' });
      try {
        // Many small writes, so that the processes meet often enough to notice a missing lock.
        const entries = Array.from({ length: 80 }, (_, index) => `Entry ${index}.`);
        const appends = entries.map((content, index) =>
          [client, second][index % 2].callTool('update-section', {
            section: '12_glossary', mode: 'append', content, targetFolder: shared.path
          }));
        const decisions = Array.from({ length: 10 }, (_, index) =>
          [client, second][index % 2].callTool('add-decision', {
            title: `Decision ${index}`,
            context: 'Context',
            decision: 'Decision',
            positiveConsequences: ['Consequence'],
            targetFolder: shared.path
          }));
        const results = await Promise.all([...appends, ...decisions]);

        expect(results.filter(result => result.isError)).toEqual([]);
        const numbers = results.slice(80).map(result => result.payload!.data.number);
        expect(new Set(numbers).size).toBe(10);
        const read = async (section: string) =>
          (await client.callTool('get-section', { section, targetFolder: shared.path })).payload!.data.content;
        const glossary = await read('12_glossary');
        expect(entries.filter(entry => !glossary.includes(entry))).toEqual([]);
        const recorded = await read('09_architecture_decisions');
        for (let index = 0; index < 10; index++) expect(recorded).toContain(`: Decision ${index}\n`);
      } finally {
        second.stop();
        shared.cleanup();
      }
    }, 20000);
  });
});
