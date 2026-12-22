#!/usr/bin/env node

import { startServer } from './server.js';

// Get project path from command line or use current directory
const projectPath = process.argv[2] || process.cwd();

// NOTE: MCP servers use stderr for logging because stdout is reserved for MCP protocol messages
console.error(`Starting arc42 MCP Server for ${projectPath}`);

try {
  // The process ends by itself when the client closes stdin.
  const server = startServer(projectPath);
  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.once(signal, () => void server.close().finally(() => process.exit(0)));
  }
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1);
}
