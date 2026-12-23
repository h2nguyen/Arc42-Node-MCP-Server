# Arc42 MCP Server Setup

## Installation

```bash
npm install -g @h2nguyen/arc42-node-mcp-server
```

Or run directly without installing:
```bash
npx -y @h2nguyen/arc42-node-mcp-server /path/to/project
```

**Requires:** Node.js >= 24.0.0

---

## Configuration

### Claude Desktop

Add to `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "npx",
      "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project"]
    }
  }
}
```

### Claude Code

Run `claude mcp add --scope project arc42-mcp-server -- npx -y @h2nguyen/arc42-node-mcp-server .` in the project root, or add this to `.mcp.json` there:

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "npx",
      "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "."]
    }
  }
}
```

With a global installation:
```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "arc42-mcp",
      "args": ["."]
    }
  }
}
```

### Cursor

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "npx",
      "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "${workspaceFolder}"]
    }
  }
}
```

### Cline

Use an absolute path. For several projects, pass `targetFolder` in the tool calls.

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "npx",
      "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project"]
    }
  }
}
```

### Troubleshooting: NVM Users

If you use NVM (Node Version Manager), the client may not find `npx`, or start it with an older Node.js version, because MCP clients don't always inherit your shell's PATH. Use the full path, and set the PATH as well, because `npx` looks for `node` there:

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "/Users/<username>/.nvm/versions/node/v24.x.x/bin/npx",
      "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/project"],
      "env": { "PATH": "/Users/<username>/.nvm/versions/node/v24.x.x/bin:/usr/local/bin:/usr/bin:/bin" }
    }
  }
}
```

Find the folder with: `nvm which 24`

---

## Workspace Configuration

The server needs a workspace path where it creates the documentation folder, `arc42-docs/` by default. There are three ways to provide it:

| Method | When Used | Example |
|--------|-----------|---------|
| **Startup argument** | Passed as a CLI argument at server start | `arc42-mcp /path/to/project` |
| **`targetFolder` parameter** | Per-tool override on individual calls | `{ "targetFolder": "/other/project" }` |
| **Fallback** | When neither above is provided | Current working directory |

**Priority:** `targetFolder` parameter > startup argument > current working directory

Use the `targetFolder` parameter when working with multiple projects simultaneously.

### Documentation Folder

From version 3.1.0, the server finds existing documentation in `arc42-docs`, `arc42`, `docs/arc42`, `docs/arc42-docs`, `docs/architecture`, and `architecture`. For any other folder of the project, add `--docs-folder` to the startup arguments of every client that works on the project:

```json
"args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/project", "--docs-folder", "documentation/software"]
```
