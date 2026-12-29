# Arc42 Node MCP Server

> **AI-Assisted Architecture Documentation following the arc42 Template**

A Model Context Protocol (MCP) server that helps you create comprehensive architecture documentation using the proven arc42 template. It works with Claude, Cursor, Cline, and other MCP-compatible tools.

[![npm](https://img.shields.io/npm/v/@h2nguyen/arc42-node-mcp-server.svg)](https://www.npmjs.com/package/@h2nguyen/arc42-node-mcp-server)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.1-blue.svg)](https://www.typescriptlang.org/)
[![MCP](https://img.shields.io/badge/MCP-2026--07--28-green.svg)](https://modelcontextprotocol.io/)

**[Quick Start](#-quick-start)** · **[Tools](#-tools)** · **[Documentation](#-documentation)** · **[Contributing](#-contributing)** · **[License and Attribution](#-license-and-attribution)**

## 📋 What is arc42?

[arc42](https://arc42.org/) is a template for architecture communication and documentation. It provides a clear structure for documenting software and system architectures, making them understandable for all stakeholders.

This MCP server brings arc42 to the age of AI-assisted development, allowing you to:

- 🤖 Generate architecture documentation with AI assistance
- 📊 Follow the proven structure across twelve well-defined sections
- 📖 Work with the official arc42 help texts in 12 languages
- ✅ See which sections are written, and find gaps and contradictions
- 🔄 Maintain consistent, up-to-date architecture docs
- 🌍 Share knowledge across worldwide development teams

The documentation consists of AsciiDoc or Markdown files in your project, so you can edit, review, and version them like code.

### The 12 arc42 Sections

1. **Introduction and Goals** - Requirements, quality goals, stakeholders
2. **Architecture Constraints** - Technical and organizational constraints
3. **Context and Scope** - Business and technical context
4. **Solution Strategy** - Fundamental decisions and strategies
5. **Building Block View** - Static decomposition of the system
6. **Runtime View** - Dynamic behavior and scenarios
7. **Deployment View** - Infrastructure and deployment
8. **Cross-cutting Concepts** - Overall regulations and approaches
9. **Architecture Decisions** - Important decisions (ADRs)
10. **Quality Requirements** - Quality requirements and scenarios
11. **Risks and Technical Debts** - Known problems and risks
12. **Glossary** - Important terms

## 🚀 Quick Start

You need [Node.js](https://nodejs.org/) 24 or later.

**1. Add the server to your MCP client.** In Claude Code, run this in your project:

```bash
claude mcp add --scope project arc42-mcp-server -- npx -y @h2nguyen/arc42-node-mcp-server .
```

For Claude Desktop, Cursor, Cline, and most other clients, add this to the MCP configuration:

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

The [setup guide](docs/setup.md) names the configuration file of each client, and covers global installation and Node.js from NVM. If the server does not start, see [Troubleshooting](docs/troubleshooting.md).

**2. Ask your assistant**, for example:

> Help me create architecture documentation for my e-commerce platform.

It creates the workspace, asks you for goals and reasons, and writes section by section. The [usage guide](docs/usage.md) shows typical dialogs and best practices.

**3. Find the result** in your project:

```
your-project/
└── arc42-docs/
    ├── arc42-documentation.adoc     # Main document, includes all sections
    ├── config.yaml                  # Project name, language, format
    ├── images/
    └── sections/
        ├── 01_introduction_and_goals.adoc
        ├── ...
        └── 12_glossary.adoc
```

You already have arc42 documentation in this layout, for example in `docs/architecture/`? The tools [find it in the usual folders](docs/configuration.md#documentation-folder).

## 🛠 Tools

| Tool                                                          | Purpose                                                  |
|---------------------------------------------------------------|----------------------------------------------------------|
| [`arc42-workflow-guide`](docs/tools.md#arc42-workflow-guide)  | Explain the 12 sections, their order, and best practices |
| [`arc42-init`](docs/tools.md#arc42-init)                      | Create the documentation workspace                       |
| [`arc42-status`](docs/tools.md#arc42-status)                  | Show language, format, and the state of each section     |
| [`generate-template`](docs/tools.md#generate-template)        | Get the structure of a section, and how to write it      |
| [`get-section`](docs/tools.md#get-section)                    | Read a section                                           |
| [`update-section`](docs/tools.md#update-section)              | Write a whole section, or add to its end                 |
| [`edit-section`](docs/tools.md#edit-section)                  | Replace exact text in a section                          |
| [`add-decision`](docs/tools.md#add-decision)                  | Add an architecture decision record (ADR)                |
| [`arc42-check`](docs/tools.md#arc42-check)                    | Find gaps and contradictions                             |

**Languages**: English, German, Spanish, French, Italian, Dutch, Portuguese, Russian, Czech, Ukrainian, Chinese, and Vietnamese. **Formats**: AsciiDoc (default) and Markdown. You choose both when you create the workspace, see [Configuration](docs/configuration.md#languages).

## 📖 Documentation

| Guide                                                             | Content                                                                  |
|-------------------------------------------------------------------|--------------------------------------------------------------------------|
| [Setup](docs/setup.md)                                            | Claude Code, Claude Desktop, Cursor, Cline, NVM, local build             |
| [Usage](docs/usage.md)                                            | Workflow, examples, and best practices                                   |
| [Tools](docs/tools.md)                                            | All tools with their parameters, and how they protect your content       |
| [Configuration](docs/configuration.md)                            | Project path, documentation folder, languages, formats, `config.yaml`    |
| [Claude Skill](docs/claude-skill.md)                              | Teach Claude how to work with the tools                                  |
| [Troubleshooting](docs/troubleshooting.md)                        | Startup problems and messages of the tools                               |
| [Docker](docs/docker.md)                                          | Run the server in a container                                            |
| [Development](docs/development.md)                                | Build, test, and update the arc42 template                               |
| [MCP Inspector](docs/mcp-inspector-testing.md)                    | Call the tools by hand                                                   |
| [Architecture](docs/arc42-docs/README.adoc)          | The arc42 documentation of this server, with all decisions               |
| [Changelog](CHANGELOG.md)                                         | What changed in each version                                             |

## 🤝 Contributing

We welcome contributions! This project serves architecture documentation needs worldwide. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to report a problem, suggest an improvement, or open a pull request.

Questions and problems: [GitHub Issues](https://github.com/h2nguyen/Arc42-Node-MCP-Server/issues)

## 📄 License and Attribution

This project is licensed under the Apache License 2.0 – see the [LICENSE](LICENSE) file for details.

**Note about arc42**: This MCP server uses material from the arc42 architecture template (https://arc42.org and https://github.com/arc42/arc42-template). The arc42 template was created by [Dr. Gernot Starke](https://github.com/gernotstarke) and [Dr. Peter Hruschka](https://github.com/Hruschka) and is licensed under Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0).

- For software code attributions, see [NOTICE](NOTICE).
- For the full arc42 license terms, see [LICENSE-ARC42](LICENSE-ARC42).

## 🙏 Acknowledgments

- [arc42](https://arc42.org/) - The proven, practical, and pragmatic architecture template
- [Dr. Gernot Starke](https://github.com/gernotstarke) and [Dr. Peter Hruschka](https://github.com/Hruschka) - Creators of arc42
- [Model Context Protocol](https://modelcontextprotocol.io/) - The protocol enabling AI tool use, including [MCP Inspector](https://github.com/modelcontextprotocol/inspector) for testing
- [dacli](https://github.com/docToolchain/dacli) - Documentation Access CLI for reviewing and validating architecture documentation

## 🔗 Links

- **arc42**: [Website](https://arc42.org/) · [Documentation](https://docs.arc42.org/) · [Examples](https://arc42.org/examples) · [FAQ](https://faq.arc42.org/) · [GitHub](https://github.com/arc42)
- **This server**: [GitHub](https://github.com/h2nguyen/Arc42-Node-MCP-Server) · [npm](https://www.npmjs.com/package/@h2nguyen/arc42-node-mcp-server)
- **MCP**: [Specification](https://modelcontextprotocol.io/specification/)

---

**Built with ❤️ for the global software architecture community**

[![Star History Chart](https://api.star-history.com/svg?repos=h2nguyen/Arc42-Node-MCP-Server&type=date&legend=top-left)](https://www.star-history.com/#h2nguyen/Arc42-Node-MCP-Server&type=date&legend=top-left)
