#!/usr/bin/env node

import { parseCommandLine } from './command-line.js';
import { startServer } from './server.js';

try {
  const context = parseCommandLine(process.argv.slice(2));

  // NOTE: MCP servers use stderr for logging because stdout is reserved for MCP protocol messages
  console.error(`Starting arc42 MCP Server for ${context.projectPath}`);

  // The process ends by itself when the client closes stdin.
  const server = startServer(context);
  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.once(signal, () => void server.close().finally(() => process.exit(0)));
  }
} catch (error) {
  console.error('Failed to start server:', error instanceof Error ? error.message : error);
  process.exit(1);
}
