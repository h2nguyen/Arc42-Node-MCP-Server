# Claude Skill for arc42

The repository contains a [skill](https://code.claude.com/docs/en/skills) for Claude Code. It teaches Claude how to document an architecture with the arc42 MCP server, so you do not have to explain it in every session:

- The workflow: look at the state, create the workspace, read the guidance, collect the facts, write, check
- The nine tools with their parameters and responses
- Which sections to write first
- To ask you for reasons and facts instead of assuming them

The skill explains how to use the tools. The tools themselves come from the MCP server, so you need [both](setup.md).

```
.claude/skills/arc42-docs-mcp/
├── SKILL.md              # Workflow, tool reference, and guidelines
└── references/
    ├── setup.md          # Installation and configuration of the MCP server
    └── examples.md       # Examples for 8 situations
```

## Installation

Get the repository, and copy the skill into your project. If you commit it, your team can use it as well:

```bash
git clone https://github.com/h2nguyen/Arc42-Node-MCP-Server.git
mkdir -p /path/to/your/project/.claude/skills
cp -r Arc42-Node-MCP-Server/.claude/skills/arc42-docs-mcp /path/to/your/project/.claude/skills/
```

To use it in all your projects, copy it to `~/.claude/skills/` instead.

When you update the server, update the copy of the skill as well. `SKILL.md` names its version and the server versions it works with.

## When Claude uses it

Claude loads the skill by itself when a request fits, for example:

| Topic                  | Example                                                                |
|------------------------|------------------------------------------------------------------------|
| Architecture documentation | "Create architecture documentation", "update the architecture docs" |
| arc42                  | "Initialize arc42 for this project"                                    |
| A section              | "Document the deployment view", "add quality requirements"             |
| Decisions              | "Document why we chose PostgreSQL", "add an ADR"                       |
