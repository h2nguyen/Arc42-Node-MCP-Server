import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio, type StdioServerHandle } from '@modelcontextprotocol/server/stdio';
import { z } from 'zod';
import { handleToolCall, TOOL_REGISTRY } from './tools/index.js';
import type { ToolContext } from './types.js';

/**
 * What an agent needs to know across tools. Clients show it before any tool
 * description, and often load the tools only when it seems to fit the task.
 */
export const SERVER_INSTRUCTIONS = `Create, maintain, and review software architecture documentation with the arc42 template (12 sections, stored as AsciiDoc or Markdown files in arc42-docs/ or another folder of the project). Use this server when the user wants to document an architecture, record an architecture decision (ADR), or check existing arc42 documentation.

Workflow
1. arc42-status shows whether a workspace exists, its language and format, and the state of each section. Without a workspace, agree on language and format with the user and call arc42-init. If documentation exists in an unusual folder, pass that folder as targetFolder.
2. For each section: generate-template returns the structure, the official arc42 guidance, places to look for the facts, and questions for a self-check. Collect the facts from the code base and the user, answer the questions, then write with update-section.
3. Change existing sections with edit-section. Record decisions with add-decision, which assigns the number.
4. arc42-check finds gaps and contradictions, and returns questions. Run it before you call the documentation complete, and answer the questions with the code.

Rules
- Write in the language and format of the workspace.
- Document only what the code or the user confirms. Ask for missing facts, and never leave invented values or [placeholders].
- State why something was decided, not only what. Keep sections short and leave out parts that do not apply.
- Before you replace a section, read it with get-section and pass its revision as expectedRevision.`;

function readVersion(): string {
  const packageJson = join(dirname(fileURLToPath(import.meta.url)), '..', 'package.json');
  return JSON.parse(readFileSync(packageJson, 'utf-8')).version;
}

export function createServer(context: ToolContext): McpServer {
  const server = new McpServer(
    { name: '@arc42/mcp-server', title: 'arc42 Architecture Documentation', version: readVersion() },
    { instructions: SERVER_INSTRUCTIONS }
  );
  for (const { name, title, description, inputSchema, outputSchema, annotations } of TOOL_REGISTRY) {
    server.registerTool(
      name,
      // Strict, because a misspelled parameter such as expectedRevision must not be ignored.
      { title, description, inputSchema: z.strictObject(inputSchema), outputSchema, annotations },
      args => handleToolCall(name, args, context)
    );
  }
  return server;
}

/** Serve clients of the 2025 protocol revisions and of 2026-07-28 over stdio. */
export function startServer(context: ToolContext): StdioServerHandle {
  return serveStdio(() => createServer(context), {
    // NOTE: stdout is reserved for MCP protocol messages
    onerror: error => console.error('MCP connection error:', error)
  });
}
