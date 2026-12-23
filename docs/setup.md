# Installation and Client Setup

The server runs on your computer. Your MCP client starts it and talks to it over standard input and output.

**Requirement:** Node.js 24 or later. Check it with `node --version`.

- [Installation](#installation)
- [Claude Code](#claude-code)
- [Claude Desktop](#claude-desktop)
- [Cursor](#cursor)
- [Cline](#cline)
- [Node.js from NVM](#nodejs-from-nvm)
- [Local build](#local-build)
- [Docker](docker.md)

## Installation

With `npx`, there is nothing to install: the client downloads the package when it starts the server. All examples below use `npx`.

You can also install the package globally:

```bash
npm install -g @h2nguyen/arc42-node-mcp-server
```

The command is then `arc42-mcp`. In the examples, replace

```json
"command": "npx",
"args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project"]
```

with

```json
"command": "arc42-mcp",
"args": ["/path/to/your/project"]
```

For a specific version, append it to the package name, for example `@h2nguyen/arc42-node-mcp-server@3.1.0`. The available versions are on [npm](https://www.npmjs.com/package/@h2nguyen/arc42-node-mcp-server) and under [GitHub Releases](https://github.com/h2nguyen/Arc42-Node-MCP-Server/releases).

The path at the end is the project you want to document. [Configuration](configuration.md) explains how the server uses it, and how to work with several projects.

## Claude Code

Run this in the root folder of your project:

```bash
claude mcp add --scope project arc42-mcp-server -- npx -y @h2nguyen/arc42-node-mcp-server .
```

It writes the server to `.mcp.json` in the project, so your team can use it as well:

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

The `.` stands for the folder in which you start Claude Code. Without `--scope project`, only you can use the server, and only in this project. With `--scope user`, it is available in all your projects.

There is also a [Claude skill](claude-skill.md) that teaches Claude how to work with the tools.

## Claude Desktop

Add the server to the configuration file:

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`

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

Restart Claude Desktop afterwards.

## Cursor

Add the server to `.cursor/mcp.json` in your project. Cursor replaces `${workspaceFolder}` with the open project:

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

## Cline

In the Cline panel, open **MCP Servers**, then **Configure**, and click **Configure MCP Servers**. The Cline CLI reads `~/.cline/data/settings/cline_mcp_settings.json`.

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project"],
      "disabled": false,
      "timeout": 60,
      "autoApprove": [
        "arc42-workflow-guide",
        "arc42-status",
        "generate-template",
        "get-section",
        "arc42-check"
      ]
    }
  }
}
```

`autoApprove` names the tools that Cline may call without asking you. The list above only has the tools that do not change files. If you also want to approve writing, add `update-section`, `edit-section`, `add-decision`, and `arc42-init`.

If you use one Cline configuration for several projects, let the agent pass the project as [`targetFolder`](configuration.md#one-server-for-several-projects).

## Node.js from NVM

Many clients start the server without loading your shell profile (`.zshrc`, `.bashrc`). They then do not find the Node.js version that NVM manages, or find an older one. Use full paths in this case.

Find the path of your Node.js version:

```bash
nvm which 24
```

It prints a path such as `/Users/yourname/.nvm/versions/node/v24.13.0/bin/node`. `npx` and `arc42-mcp` are in the same `bin` folder.

The most reliable configuration uses a global installation and names both files:

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "/Users/yourname/.nvm/versions/node/v24.13.0/bin/node",
      "args": [
        "/Users/yourname/.nvm/versions/node/v24.13.0/bin/arc42-mcp",
        "/path/to/your/project"
      ]
    }
  }
}
```

The full path of `arc42-mcp` alone is not enough: the script looks for `node` in the `PATH` and may find another version. The same applies to `npx`. Set the `PATH` if you want to keep using it:

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "/Users/yourname/.nvm/versions/node/v24.13.0/bin/npx",
      "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project"],
      "env": {
        "PATH": "/Users/yourname/.nvm/versions/node/v24.13.0/bin:/usr/local/bin:/usr/bin:/bin"
      }
    }
  }
}
```

After an update of Node.js, change the version in these paths, and install the package again if you installed it globally.

## Local build

[Build the server](development.md#building-from-source), then start it from the `dist` folder:

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "node",
      "args": [
        "/path/to/Arc42-Node-MCP-Server/dist/index.js",
        "/path/to/your/project"
      ]
    }
  }
}
```

## Check the setup

Ask your assistant: *"What is the state of our arc42 documentation?"* It should call `arc42-status`. In a project without documentation, the answer is that the workspace is not initialized, and the next step is [`arc42-init`](tools.md#arc42-init).

If the server does not start, see [Troubleshooting](troubleshooting.md).
