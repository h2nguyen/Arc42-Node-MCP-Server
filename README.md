# Arc42 Node MCP Server

> **AI-Assisted Architecture Documentation following the arc42 Template**

A Model Context Protocol (MCP) server that helps you create comprehensive architecture documentation using the proven arc42 template. Perfect for AI-assisted documentation with Claude, Cursor, Cline and other MCP-compatible tools.

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.1-blue.svg)](https://www.typescriptlang.org/)
[![MCP](https://img.shields.io/badge/MCP-2026--07--28-green.svg)](https://modelcontextprotocol.io/)

## Table of Content

<!-- TOC -->
* [📋 What is arc42?](#-what-is-arc42)
  * [arc42 Template Reference](#arc42-template-reference)
    * [Updating to the Latest arc42 Template](#updating-to-the-latest-arc42-template)
* [🚀 Quick Start](#-quick-start)
  * [Installation](#installation)
  * [Setup in Claude Desktop](#setup-in-claude-desktop)
  * [Setup in Cursor](#setup-in-cursor)
  * [Setup in Cline](#setup-in-cline)
    * [Troubleshooting: NVM Users](#troubleshooting-nvm-users)
  * [Understanding Workspace Configuration](#understanding-workspace-configuration)
    * [Option 1: Default Workspace Path (Server Startup Argument)](#option-1-default-workspace-path-server-startup-argument)
    * [Option 2: Dynamic targetFolder Parameter (Per-Tool Override)](#option-2-dynamic-targetfolder-parameter-per-tool-override)
    * [Option 3: Documentation Folder](#option-3-documentation-folder)
    * [Recommendation](#recommendation)
  * [First Steps](#first-steps)
* [🛠️ Available Tools](#-available-tools)
  * [arc42-workflow-guide](#arc42-workflow-guide)
  * [arc42-init](#arc42-init)
  * [arc42-status](#arc42-status)
  * [generate-template](#generate-template)
  * [get-section](#get-section)
  * [update-section](#update-section)
  * [edit-section](#edit-section)
  * [add-decision](#add-decision)
  * [arc42-check](#arc42-check)
* [🌍 Multi-Language Support](#-multi-language-support)
  * [Supported Languages](#supported-languages)
  * [Using Languages](#using-languages)
  * [Language Configuration](#language-configuration)
* [📄 Multi-Format Support](#-multi-format-support)
  * [Supported Formats](#supported-formats)
  * [Using Formats](#using-formats)
  * [Format Configuration](#format-configuration)
* [📚 The 12 arc42 Sections](#-the-12-arc42-sections)
* [📖 Usage Examples](#-usage-examples)
  * [Example 1: Starting Fresh](#example-1-starting-fresh)
  * [Example 2: Document Specific Section](#example-2-document-specific-section)
  * [Example 3: Add Architecture Decision](#example-3-add-architecture-decision)
* [🏗️ Project Structure](#-project-structure)
* [🎯 Best Practices](#-best-practices)
  * [For AI Assistants](#for-ai-assistants)
  * [For Users](#for-users)
* [🧠 Claude Skill for Arc42](#-claude-skill-for-arc42)
  * [What Is the Arc42 Skill?](#what-is-the-arc42-skill)
  * [Installing the Skill in Other Projects](#installing-the-skill-in-other-projects)
  * [Skill Triggers](#skill-triggers)
  * [Benefits for Your Projects](#benefits-for-your-projects)
* [🔧 Development](#-development)
  * [Development Methodology](#development-methodology)
  * [Documentation Quality Assurance](#documentation-quality-assurance)
  * [Building from Source](#building-from-source)
  * [Running in Development Mode](#running-in-development-mode)
* [🧪 Testing](#-testing)
  * [Running Tests](#running-tests)
  * [Test Structure](#test-structure)
  * [Coverage Thresholds](#coverage-thresholds)
  * [Test Categories](#test-categories)
  * [CI/CD Pipeline](#cicd-pipeline)
* [🐳 Docker Support](#-docker-support)
  * [Building the Docker Image](#building-the-docker-image)
  * [Running with Docker](#running-with-docker)
  * [Using Docker Compose](#using-docker-compose)
  * [Testing with MCP Inspector standalone (Recommended)](#testing-with-mcp-inspector-standalone-recommended)
  * [Docker Compose Services](#docker-compose-services)
  * [Testing Workflow](#testing-workflow)
* [🤝 Contributing](#-contributing)
* [📄 License](#-license)
* [🙏 Acknowledgments](#-acknowledgments)
* [📞 Support](#-support)
* [🔗 Links](#-links)
* [⭐ Star History](#-star-history)
<!-- TOC -->

## 📋 What is arc42?

[arc42](https://arc42.org/) is a template for architecture communication and documentation. It provides a clear structure for documenting software and system architectures, making them understandable for all stakeholders.

This MCP server brings arc42 to the age of AI-assisted development, allowing you to:
- 🤖 Generate architecture documentation with AI assistance
- 📊 Follow the proven structure across twelve well-defined sections
- 📖 Work with the official arc42 help texts in 11 languages
- ✅ See which sections are written, and find gaps and contradictions
- 🔄 Maintain consistent, up-to-date architecture docs
- 🌍 Share knowledge across worldwide development teams

### arc42 Template Reference

The help texts and version information come from the official arc42 template, which is included as a **git submodule**. The npm package contains them in generated form.

| Property       | Value                                                           |
|----------------|-----------------------------------------------------------------|
| Source         | [arc42/arc42-template](https://github.com/arc42/arc42-template) |
| Submodule Path | `vendor/arc42-template`                                         |
| Version File   | `vendor/arc42-template/EN/version.properties`                   |

> **Note**: This server provides native templates in both **AsciiDoc** and **Markdown** formats for all 11 supported languages. AsciiDoc is the default format for new projects.

To display the current arc42 template version:

```bash
npm run show:arc42-version
```

#### Updating to the Latest arc42 Template

This project uses a **dynamic version loading approach**:
- **Git submodule** (`vendor/arc42-template`) provides the upstream template
- **Version info is read dynamically** from `vendor/arc42-template/EN/version.properties` at runtime
- **Help texts and fallback versions are generated** from the submodule into `src/templates/arc42-help/`

To update to the latest arc42 template version:

```bash
# Update submodule, regenerate the help texts, and display the new version
npm run update:arc42

# Or manually:
npm run submodule:update       # Pull latest from upstream
npm run generate:arc42-help    # Regenerate src/templates/arc42-help/
npm run check:arc42-help       # Fails if the generated files are outdated
npm run show:arc42-version     # Display new version info

# Review and test
npm test                       # Ensure tests pass
git diff                       # Review changes
git add vendor/arc42-template src/templates/arc42-help
```

For contributors cloning the repo, initialize the submodule:

```bash
git clone --recurse-submodules https://github.com/h2nguyen/Arc42-Node-MCP-Server.git
# Or after cloning:
npm run submodule:init
```

> **Note for npm package users**: The submodule is not included in the npm package. The generated files provide the same help texts and version information.

## 🚀 Quick Start

### Installation

```bash
# Install globally (installs latest version by default)
npm install -g @h2nguyen/arc42-node-mcp-server

# Or install a specific version
npm install -g @h2nguyen/arc42-node-mcp-server@<version>
```

> **Tip**: Check [npm](https://www.npmjs.com/package/@h2nguyen/arc42-node-mcp-server) or [GitHub Releases](https://github.com/h2nguyen/Arc42-Node-MCP-Server/releases) for available versions.

### Setup in Claude Desktop

Add to your Claude configuration file:

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

**Using npx (no installation required):**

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

**Using global installation:**

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "arc42-mcp",
      "args": ["/path/to/your/project"]
    }
  }
}
```

### Setup in Cursor

Add to your MCP settings in Cursor:

**Using npx (no installation required):**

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

**Using global installation:**

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "arc42-mcp",
      "args": ["${workspaceFolder}"]
    }
  }
}
```

### Setup in Cline

Add to your Cline MCP settings file (`~/.cline/data/settings/cline_mcp_settings.json`):

**Using npx (no installation required):**

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "disabled": false,
      "timeout": 60,
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project"],
      "autoApprove": [
        "arc42-workflow-guide",
        "arc42-init",
        "arc42-status",
        "update-section",
        "generate-template",
        "get-section",
        "edit-section",
        "add-decision",
        "arc42-check"
      ]
    }
  }
}
```

> ⚠️ **Important for NVM users**: For the npx approach to work with NVM, you may need to use the full path to npx: `/path/to/.nvm/versions/node/vXX.X.X/bin/npx`

**Using npm package with NVM:**

> ⚠️ **Important for NVM users**: Cline spawns MCP servers without loading your shell profile (`.zshrc`/`.bashrc`), so NVM-managed Node.js paths are not in PATH. You must use **full absolute paths** to both the Node.js binary and the `arc42-mcp` command. See [Troubleshooting: NVM Users](#troubleshooting-nvm-users) for details.

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "disabled": false,
      "timeout": 60,
      "type": "stdio",
      "command": "/path/to/.nvm/versions/node/vXX.X.X/bin/node",
      "args": [
        "/path/to/.nvm/versions/node/vXX.X.X/bin/arc42-mcp",
        "/path/to/your/project"
      ],
      "autoApprove": [
        "arc42-workflow-guide",
        "arc42-init",
        "arc42-status",
        "update-section",
        "generate-template",
        "get-section",
        "edit-section",
        "add-decision",
        "arc42-check"
      ]
    }
  }
}
```

To find your NVM paths, run:
```bash
# Get the Node.js binary path
nvm which current
# Example output: /Users/yourname/.nvm/versions/node/v24.13.0/bin/node

# The arc42-mcp command is in the same bin directory
# /Users/yourname/.nvm/versions/node/v24.13.0/bin/arc42-mcp
```

**Using npm package without NVM (system Node.js):**

If Node.js is installed system-wide (not via NVM), you can use the simpler configuration:

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "disabled": false,
      "timeout": 60,
      "type": "stdio",
      "command": "arc42-mcp",
      "args": ["/path/to/your/project"],
      "autoApprove": [
        "arc42-workflow-guide",
        "arc42-init",
        "arc42-status",
        "update-section",
        "generate-template",
        "get-section",
        "edit-section",
        "add-decision",
        "arc42-check"
      ]
    }
  }
}
```

**Using local build:**

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "disabled": false,
      "timeout": 60,
      "type": "stdio",
      "command": "node",
      "args": [
        "/path/to/Arc42-Node-MCP-Server/dist/index.js",
        "/path/to/your/project"
      ],
      "autoApprove": [
        "arc42-workflow-guide",
        "arc42-init",
        "arc42-status",
        "update-section",
        "generate-template",
        "get-section",
        "edit-section",
        "add-decision",
        "arc42-check"
      ]
    }
  }
}
```

> **Note**: For local builds with NVM, use the full path to the Node.js binary as the `command` instead of just `node`.

#### Troubleshooting: NVM Users

If you see "MCP error -32001: Request timed out" or the server fails to start, this is typically caused by NVM path issues:

1. **Problem**: Cline spawns processes without sourcing shell profiles, so `node` and `arc42-mcp` commands resolve to system paths (or aren't found at all) instead of NVM-managed versions.

2. **Solution**: Use full absolute paths in your configuration:
   - `command`: Full path to the Node.js binary (e.g., `~/.nvm/versions/node/v24.13.0/bin/node`)
   - First `args` item: Full path to `arc42-mcp` (e.g., `~/.nvm/versions/node/v24.13.0/bin/arc42-mcp`)

3. **Why both paths?**: Even if you use the full path to `arc42-mcp`, the script's shebang (`#!/usr/bin/env node`) will resolve `node` from PATH, which may point to an incompatible system Node.js version. By specifying Node.js directly as the command, we bypass the shebang entirely.

### Understanding Workspace Configuration

The arc42 MCP server needs to know **where to create and manage documentation files**. There are three settings:

#### Option 1: Default Workspace Path (Server Startup Argument)

When starting the MCP server, you can provide a default workspace path as a command line argument:

```bash
node dist/index.js /path/to/my-project
```

This sets `/path/to/my-project` as the default location. The server will create documentation at `/path/to/my-project/arc42-docs/`, unless you choose [another folder](#option-3-documentation-folder).

**In MCP configurations:**
- Claude Desktop: `"args": ["/path/to/your/project"]`
- Cursor: `"args": ["${workspaceFolder}"]` (dynamically uses the current project)
- Cline: `"args": ["/path/to/dist/index.js", "/path/to/default/project"]`

If no path is provided, the server uses the current working directory (`process.cwd()`).

#### Option 2: Dynamic targetFolder Parameter (Per-Tool Override)

Each tool call can include an optional `targetFolder` parameter to override the default workspace:

```json
arc42-init {
  "projectName": "My Project",
  "targetFolder": "/Users/me/another-project"
}
```

This is useful when:
- You want to work with multiple projects without reconfiguring the server
- You're using Cline/other AI assistants where workspace context may vary
- You want the AI agent to dynamically choose where to write documentation

**Priority**: `targetFolder` parameter (if provided) > Server startup argument > Current working directory

#### Option 3: Documentation Folder

The documentation does not have to be in `arc42-docs/`. The tools find it by themselves in these folders of the project:

`arc42-docs`, `arc42`, `docs/arc42`, `docs/arc42-docs`, `docs/architecture`, `architecture`

They also find it in the project folder itself, for example in a repository that only holds the documentation. A folder counts if it has at least one section file, such as `sections/01_introduction_and_goals.adoc` or `.md`; for `arc42-docs`, `config.yaml` or `sections/` is enough. `arc42-docs` comes first. If it has no documentation and several of the others do, the tools ask which one to use instead of guessing.

- **Create the documentation in one of these folders**: pass it to `arc42-init`, for example `"docsFolder": "docs/architecture"`
- **Use any other folder of the project**: start the server with `--docs-folder`. The option takes the place of `arc42-docs` as the first folder, and also applies to a `targetFolder`. Every client that works on the project needs the same option:

  ```json
  "args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project", "--docs-folder", "documentation/software"]
  ```

- **Use existing documentation anywhere**: pass its folder as `targetFolder`, or start the server with it as the project path. Links in it must then stay inside this folder

A project has one workspace. If the tools find one, `arc42-init` does not create a second one; to change the folder, move it.

#### Recommendation

| Use Case                   | Recommendation                           |
|----------------------------|------------------------------------------|
| Single project focus       | Set default path in server args          |
| Multi-project workflow     | Use `targetFolder` parameter dynamically |
| IDE with workspace support | Use `${workspaceFolder}` variable        |
| Cline/AI agents            | Omit default path, use `targetFolder`    |
| Own folder convention      | Add `--docs-folder` to the server args   |

### First Steps

1. **Initialize documentation**: Ask your AI assistant to run `arc42-init` with your project name
2. **Get a template**: `generate-template` returns the structure and the official arc42 guidance of a section
3. **Write**: `update-section` saves a section, `edit-section` changes parts of it, `add-decision` records an ADR
4. **Look at the state**: `arc42-status` shows which sections are written
5. **Review**: `arc42-check` finds gaps and contradictions

## 🛠️ Available Tools

Every tool returns `success`, `message`, and usually `data` and `nextSteps`, both as structured content and as JSON text. All tools accept an optional `targetFolder`: the absolute path of the project, or of its documentation folder. For a new workspace, pass the project and choose the folder with `docsFolder`.

### arc42-workflow-guide
Read the workflow guide: the 12 sections, the order to write them in, and best practices.

```typescript
arc42-workflow-guide {
  language?: "EN" | "DE" | "ES" | ...  // Default: language of the workspace, otherwise EN
  format?: "asciidoc" | "markdown"     // Default: format of the workspace, otherwise asciidoc
}
```

### arc42-init
Create the documentation workspace for your project.

```typescript
arc42-init {
  projectName: "Your Project Name",
  language?: "EN",       // Default: EN
  format?: "asciidoc",   // Default: asciidoc
  docsFolder?: "arc42-docs" | "arc42" | "docs/arc42" | "docs/arc42-docs" | "docs/architecture" | "architecture",
  force?: false          // Start over; the previous files move to .backup/ in the documentation folder
}
```

If the folder has a README or an `arc42-documentation` file that is not from `arc42-init` or was changed much since, the tool leaves it as it is, also with `force`, and names it in `warnings`.

With AsciiDoc, `arc42-documentation.adoc` includes all sections, so one Asciidoctor run renders the whole document.

### arc42-status
See language, format, and the state of each section.

```typescript
arc42-status {
  detail?: "concise" | "full"  // "full" adds titles, paths, revisions, and open points
}
```

| State         | Meaning                                                |
|---------------|--------------------------------------------------------|
| `missing`     | The file does not exist                                |
| `empty`       | Only a heading, as created by `arc42-init`             |
| `template`    | Template text without own content                      |
| `in-progress` | Open placeholders, or parts that arc42 expects missing |
| `written`     | Own content without open points                        |

The state describes the structure. It does not say whether the content is correct.

### generate-template
Get the structure of a section and the official arc42 guidance on what belongs into it.

```typescript
generate-template {
  section: "01_introduction_and_goals" | "02_architecture_constraints" | ...,
  include?: "all" | "template" | "guidance",  // Default: all
  language?: "EN" | "DE" | "ES" | ...,        // Default: language of the workspace
  format?: "asciidoc" | "markdown"            // Default: format of the workspace
}
```

### get-section
Read a section with its revision and file metadata.

```typescript
get-section {
  section: "01_introduction_and_goals"
}
```

### update-section
Write a whole section, or add to its end.

```typescript
update-section {
  section: "01_introduction_and_goals",
  content: "= Your AsciiDoc or Markdown content here",
  mode?: "replace" | "append",  // Default: replace
  expectedRevision?: "3f2a…"    // From get-section: refuses to write if the section changed since
}
```

Without `expectedRevision`, replacing written content keeps a copy of the previous version in `.backup/sections/` of the documentation folder. The server never deletes backups, and the folder ignores itself in Git.

The tools do not write to files that are read-only or not encoded in UTF-8. They also refuse to work when the documentation folder or something they use in it is a link that leads out of the project, because a cloned project may contain links that somebody else placed there. For documentation in another place, pass its folder as `targetFolder`.

### edit-section
Replace exact text in a section without sending the whole section.

```typescript
edit-section {
  section: "04_solution_strategy",
  edits: [{ oldText: "We use Redis.", newText: "We use Valkey." }]
}
```

Each `oldText` must occur exactly once. Either all edits are applied or none.

### add-decision
Add an architecture decision record to section 9. The server assigns the next number and writes the headings in the language and format of the workspace.

```typescript
add-decision {
  title: "Use PostgreSQL for order data",
  context: "...",
  decision: "...",
  positiveConsequences?: ["..."],  // At least one consequence is required
  negativeConsequences?: ["..."],
  alternatives?: [{ name: "MongoDB", reason: "..." }],
  status?: "proposed" | "accepted" | "deprecated" | "superseded"  // Default: proposed
}
```

### arc42-check
Find gaps and contradictions. The tool does not change files.

```typescript
arc42-check {
  sections?: ["10_quality_requirements"]  // Default: all sections
}
```

It reports missing and empty sections, open placeholders, example values left from a template, parts that arc42 expects, quality goals from section 1 that section 10 does not mention, incomplete or duplicate ADRs, broken links and images, markup of the wrong format, files that are not encoded in UTF-8, and sections that exist in both formats. It cannot tell whether the statements are true.

## 🌍 Multi-Language Support

This MCP server supports documentation templates in **11 languages**, matching the official arc42 template translations.

### Supported Languages

| Code | Language   | Native Name |
|------|------------|-------------|
| EN   | English    | English     |
| DE   | German     | Deutsch     |
| ES   | Spanish    | Español     |
| FR   | French     | Français    |
| IT   | Italian    | Italiano    |
| NL   | Dutch      | Nederlands  |
| PT   | Portuguese | Português   |
| RU   | Russian    | Русский     |
| CZ   | Czech      | Čeština     |
| UKR  | Ukrainian  | Українська  |
| ZH   | Chinese    | 中文          |

### Using Languages

**Initialize with a specific language:**

```typescript
arc42-init {
  projectName: "Mein Projekt",
  language: "DE"  // German templates and section titles
}
```

**Generate templates in a specific language:**

```typescript
generate-template {
  section: "01_introduction_and_goals",
  language: "FR"  // French template
}
```

**Get workflow guide in a specific language:**

```typescript
arc42-workflow-guide {
  language: "ES"  // Spanish guide
}
```

### Language Configuration

The language is stored in `config.yaml` when you initialize a workspace:

```yaml
projectName: My Project
language: DE
format: asciidoc
```

- `arc42-status` reads and displays the configured language
- Templates, guidance, and section titles follow this setting, unless a tool call names another language
- Language codes are case-insensitive (`de`, `DE`, `De` all work)

## 📄 Multi-Format Support

This MCP server supports documentation output in **2 formats**: Markdown and AsciiDoc.

### Supported Formats

| Code       | Format   | Extension | Aliases                      |
|------------|----------|-----------|------------------------------|
| `asciidoc` | AsciiDoc | `.adoc`   | adoc, ascii, asciidoctor, asc |
| `markdown` | Markdown | `.md`     | md, mdown, mkd               |

> **Default**: AsciiDoc is the default format for new projects. AsciiDoc provides richer formatting features (includes, admonitions, cross-references) ideal for professional documentation.

### Using Formats

**Initialize with a specific format:**

```typescript
arc42-init {
  projectName: "My Project",
  format: "markdown"  // Use Markdown instead of default AsciiDoc
}
```

**Generate templates in a specific format:**

```typescript
generate-template {
  section: "01_introduction_and_goals",
  format: "asciidoc"  // AsciiDoc template
}
```

**Get workflow guide in a specific format:**

```typescript
arc42-workflow-guide {
  format: "markdown"  // Markdown guide
}
```

**Combine language and format:**

```typescript
arc42-init {
  projectName: "Mein Projekt",
  language: "DE",
  format: "asciidoc"  // German AsciiDoc templates
}
```

### Format Configuration

The format is stored in `config.yaml` when you initialize a workspace:

```yaml
projectName: My Project
language: EN
format: asciidoc
```

- `arc42-status` reads and displays the configured format
- Templates and the workflow guide follow this setting, unless a tool call names another format
- `update-section` detects the format from the existing file
- `get-section` supports both `.md` and `.adoc` files
- Format codes are case-insensitive and support aliases (`adoc`, `ASCIIDOC`, `md` all work)

## 📚 The 12 arc42 Sections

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
11. **Risks and Technical Debt** - Known problems and risks
12. **Glossary** - Important terms

## 📖 Usage Examples

### Example 1: Starting Fresh

```
You: "Help me create architecture documentation for my e-commerce platform"

AI runs: arc42-workflow-guide
AI runs: arc42-init { projectName: "E-Commerce Platform" }
AI runs: generate-template { section: "01_introduction_and_goals" }

AI: "Let's start with Section 1. What are your top 3 quality goals?"
```

### Example 2: Document Specific Section

```
You: "Document the deployment architecture - we use AWS with ECS"

AI runs: generate-template { section: "07_deployment_view" }
AI creates content with your AWS/ECS details
AI runs: update-section { 
  section: "07_deployment_view",
  content: "..." 
}
```

### Example 3: Add Architecture Decision

```
You: "Document why we chose PostgreSQL over MongoDB"

AI asks for the reasons it cannot find in the code base
AI runs: add-decision {
  title: "Use PostgreSQL for order data",
  context: "...",
  decision: "...",
  positiveConsequences: ["..."],
  negativeConsequences: ["..."],
  alternatives: [{ name: "MongoDB", reason: "..." }],
  status: "accepted"
}

AI: "Recorded as ADR-004."
```

## 🏗️ Project Structure

After initialization, your project will have (`.adoc` with the default AsciiDoc format, `.md` with `format: "markdown"`; the folder can have [another name](#option-3-documentation-folder)):

```
your-project/
└── arc42-docs/
    ├── README.adoc                  # Getting started guide
    ├── arc42-documentation.adoc     # Main document, includes all sections
    ├── config.yaml                  # Configuration
    ├── images/                      # Diagrams and images
    └── sections/                    # Individual section files
        ├── 01_introduction_and_goals.adoc
        ├── 02_architecture_constraints.adoc
        ├── 03_context_and_scope.adoc
        ├── 04_solution_strategy.adoc
        ├── 05_building_block_view.adoc
        ├── 06_runtime_view.adoc
        ├── 07_deployment_view.adoc
        ├── 08_concepts.adoc
        ├── 09_architecture_decisions.adoc
        ├── 10_quality_requirements.adoc
        ├── 11_technical_risks.adoc
        └── 12_glossary.adoc
```

## 🎯 Best Practices

### For AI Assistants

1. **Start with the status**: `arc42-status` shows whether a workspace exists and what is missing
2. **Read the guidance**: Run `generate-template` before writing a section for the first time
3. **Pass the revision**: Give `update-section` the `expectedRevision` from `get-section`, so that changes by others are not lost
4. **Use diagrams**: Generate Mermaid/PlantUML diagrams in the content
5. **Ask clarifying questions**: Don't assume - ask the user for specific details

### For Users

1. **Start with Section 1**: Always begin with Introduction and Goals
2. **Be iterative**: You don't need to complete all sections immediately
3. **Focus on decisions**: Document WHY, not just WHAT
4. **Keep it current**: Update as architecture evolves
5. **Use version control**: Commit your documentation folder to Git

## 🧠 Claude Skill for Arc42

This project includes a pre-built **Claude Skill** that teaches Claude (via [Claude Code](https://docs.anthropic.com/en/docs/claude-code) or any skill-aware Claude integration) how to effectively use the arc42 MCP server tools for architecture documentation — without manual prompting.

### What Is the Arc42 Skill?

The skill is a structured knowledge package located at `.claude/skills/arc42-docs-mcp/` containing:

```
.claude/skills/arc42-docs-mcp/
├── SKILL.md              # Skill definition with workflows, tool reference, and behavioral guidelines
└── references/
    ├── setup.md          # MCP server installation and configuration for all clients
    └── examples.md       # Practical usage examples (8 scenarios)
```

When present in a project, Claude automatically loads the skill and understands:

- The correct **workflow order** for arc42 documentation (status → init → template → write → check)
- **All 9 MCP tools**, their parameters, and expected responses
- **Best practices** such as always generating a template before writing, recording ADRs with `add-decision`, and asking clarifying questions before assuming project details
- The **recommended documentation order** (Section 1 → 3 → 4 → 5 → 9, then fill the remaining sections)

### Installing the Skill in Other Projects

To enable the arc42 skill in any project where Claude Code is used:

**Option 1: Copy the skill directory**

```bash
# From your project root
mkdir -p .claude/skills
cp -r /path/to/Arc42-Node-MCP-Server/.claude/skills/arc42-docs-mcp .claude/skills/
```

**Option 2: Symlink (keeps the skill up-to-date)**

```bash
# From your project root
mkdir -p .claude/skills
ln -s /path/to/Arc42-Node-MCP-Server/.claude/skills/arc42-docs-mcp .claude/skills/arc42-docs-mcp
```

> **Prerequisite**: The arc42 MCP server must also be configured in your project's MCP settings (`.mcp.json`, Claude Desktop config, etc.). The skill teaches Claude *how* to use the tools, but the MCP server must be running to provide them. See [Setup in Claude Desktop](#setup-in-claude-desktop), [Setup in Cursor](#setup-in-cursor), or [Setup in Cline](#setup-in-cline) for server configuration.

After installation, commit the `.claude/skills/arc42-docs-mcp/` directory to version control so all team members benefit from the skill automatically.

### Skill Triggers

Claude activates the arc42 skill when it detects any of the following in conversation:

| Trigger                             | Examples                                                                                     |
|-------------------------------------|----------------------------------------------------------------------------------------------|
| Architecture documentation keywords | "create architecture documentation", "document the architecture", "update architecture docs" |
| Arc42 references                    | "arc42", "initialize arc42", "arc42 template"                                                |
| Section-specific requests           | "document the deployment view", "add quality requirements", "describe the building blocks"   |
| ADR mentions                        | "add an Architecture Decision Record", "document why we chose PostgreSQL"                    |
| Any of the 12 arc42 sections        | Introduction and Goals, Constraints, Context and Scope, Solution Strategy, etc.              |

### Benefits for Your Projects

| Benefit                | Without Skill                                     | With Skill                                                                        |
|------------------------|---------------------------------------------------|-----------------------------------------------------------------------------------|
| **Workflow knowledge** | Must manually prompt Claude to follow arc42 order | Claude automatically follows status → init → template → write → check            |
| **Tool usage**         | May call tools incorrectly or skip steps          | Calls the right tools with correct parameters in the right sequence               |
| **Content quality**    | Generic documentation output                      | Generates templates first, asks clarifying questions, documents WHY not just WHAT |
| **ADR handling**       | Risk of overwriting existing decisions            | Uses `add-decision`, which assigns the number and keeps existing ADRs             |
| **Format awareness**   | May mix AsciiDoc and Markdown syntax              | Checks `arc42-status` for configured format and writes consistently               |
| **Multi-language**     | Defaults to English only                          | Respects configured language across all tool calls                                |
| **Team consistency**   | Each developer gets different results             | Shared skill in version control ensures consistent documentation quality          |

## 🔧 Development

### Development Methodology

This project is developed using **Spec Driven Development (SDD)**, a methodology that emphasizes creating detailed specifications before implementation. Features are planned, documented, and approved through a structured workflow before any code is written.

The SDD workflow is powered by [@pimzino/spec-workflow-mcp](https://www.npmjs.com/package/@pimzino/spec-workflow-mcp), an MCP server that provides:
- Structured specification workflow (Requirements → Design → Tasks → Implementation)
- Real-time web dashboard for tracking progress
- Approval gates between development phases
- Implementation logging for knowledge preservation

### Documentation Quality Assurance

Architecture documentation is reviewed and validated using [dacli](https://github.com/docToolchain/dacli), a Documentation Access CLI that bridges LLMs with documentation projects. As an MCP server, dacli enables:
- Hierarchical navigation and content retrieval of documentation
- Full-text search across all documentation sections
- Structure validation to detect orphaned files and issues
- Programmatic querying and manipulation of AsciiDoc/Markdown content

### Building from Source

```bash
git clone https://github.com/h2nguyen/Arc42-Node-MCP-Server.git
cd Arc42-Node-MCP-Server
npm install
npm run build
```

### Running in Development Mode

```bash
npm run dev /path/to/your/project
```

## 🧪 Testing

This project maintains high-quality standards with a comprehensive test suite using [Vitest](https://vitest.dev/).

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Test Structure

```
src/__tests__/
├── fixtures/
│   └── test-helpers.ts     # Shared test utilities and constants
├── integration/            # Contract tests against the built server over stdio
├── templates/              # Templates, languages, formats, and help texts
├── tools/                  # One file per tool, plus data-safety.test.ts (locks, revisions, backups)
├── workspace.test.ts       # Configuration, location, and file choice
├── workspace-failures.test.ts  # Interrupted writes and lost locks
└── types.test.ts           # Tests for types and constants
```

### Coverage Thresholds

The project enforces minimum coverage thresholds to maintain quality:

| Metric     | Threshold |
|------------|-----------|
| Statements | 80%       |
| Branches   | 75%       |
| Functions  | 90%       |
| Lines      | 80%       |

### Test Categories

- **Unit Tests**: Core functions, type helpers, and constants
- **Template Tests**: All twelve arc42 section templates for structure and guidance content
- **Tool Tests**: MCP tool definitions and execution behavior
- **Error Handling**: Invalid inputs, edge cases, and graceful failure

### CI/CD Pipeline

The GitHub Actions workflow runs automatically on pull requests and pushes:

- **Lint**: TypeScript type checking and ESLint
- **Test**: Multi-version Node.js matrix (22, 24) with coverage reporting
- **Docker**: Container build verification
- **Security**: npm audit for vulnerability scanning

## 🐳 Docker Support

### Building the Docker Image

```bash
docker build -t arc42-node-mcp-server .
```

### Running with Docker

```bash
# Run with a mounted project directory
docker run -v /path/to/project:/project arc42-node-mcp-server

# Interactive mode
docker run -it -v /path/to/project:/project arc42-node-mcp-server
```

### Using Docker Compose

Docker Compose provides convenient setups for development and testing:

```bash
# Build the container
docker compose build

# Run the MCP server
docker compose run --rm arc42-node-mcp-server

# Run in development mode with live reload
docker compose up dev
```

### Testing with MCP Inspector standalone (Recommended)

The [MCP Inspector](https://github.com/modelcontextprotocol/inspector) provides a web-based UI for testing MCP servers.

> 📖 **Detailed Guide**: See [docs/mcp-inspector-testing.md](docs/mcp-inspector-testing.md) for complete step-by-step instructions.

**Quick Start with npx (Recommended):**

```bash
# Build the project
npm run build

# Start MCP Inspector with the arc42 server
npx @modelcontextprotocol/inspector node dist/index.js ./test-project
```

Then open **http://localhost:6274** in your browser.

**Using Docker Compose:**

```bash
# Prerequisites: Build the project first
npm run build

# Create a test directory
mkdir -p test-project

# Start MCP Inspector with the arc42 server
docker compose up mcp-inspector
```

Then open **http://localhost:6274** in your browser. The server should **auto-connect**, and you'll see the six arc42 tools in the "Tools" tab, see the following screenshot:

![MCP-Inspector-Screenshot.png](docs/mcp-inspector-screenshot.png)

> **Note**: If auto-connect doesn't work, manually configure using **container paths**:
> - Command: `node`
> - Arguments: `/app/dist/index.js /project`
>
> ⚠️ Do NOT use local paths like `/Users/yourname/...` - these don't exist inside the Docker container.

**Configuring MCP Inspector Manually (Standalone):**

If running MCP Inspector standalone (not via Docker), configure these settings with your **local absolute paths**:

| Field          | Value                                                    |
|----------------|----------------------------------------------------------|
| Transport Type | `STDIO`                                                  |
| Command        | `node`                                                   |
| Arguments      | `/full/path/to/dist/index.js /full/path/to/test-project` |

Click **Connect** to start testing the tools.

The Inspector allows you to:
- Browse available tools (`arc42-workflow-guide`, `arc42-init`, `arc42-status`, etc.)
- Execute tools with custom parameters
- Inspect request/response payloads
- Test the complete MCP protocol interaction

### Docker Compose Services

| Service                 | Description                        | Usage                                                     |
|-------------------------|------------------------------------|-----------------------------------------------------------|
| `arc42-node-mcp-server` | Production-ready container         | `docker compose run --rm arc42-node-mcp-server`           |
| `mcp-inspector`         | MCP Inspector with stdio transport | `docker compose up mcp-inspector` → http://localhost:6274 |
| `dev`                   | Development mode with live reload  | `docker compose up dev`                                   |

### Testing Workflow

```bash
# 1. Create a test project directory
mkdir -p test-project

# 2. Build the project
npm run build

# 3. Start MCP Inspector
docker compose up mcp-inspector

# 4. Open browser at http://localhost:6274

# 5. Test tools:
#    - Call arc42-workflow-guide (no params)
#    - Call arc42-init with {"projectName": "Test Project"}
#    - Call arc42-status (no params)
#    - Call generate-template with {"section": "01_introduction_and_goals"}
```

## 🤝 Contributing

We welcome contributions! This project serves architecture documentation needs worldwide.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## 📄 License

This project is licensed under the Apache License 2.0 – see the [LICENSE](LICENSE) file for details.

**Note about arc42**: This MCP server uses material from the arc42 architecture template (https://arc42.org and https://github.com/arc42/arc42-template). The arc42 template was created by [Dr. Gernot Starke](https://github.com/gernotstarke) and [Dr. Peter Hruschka](https://github.com/Hruschka) and is licensed under Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0).

- For software code attributions, see [NOTICE](NOTICE).
- For the full arc42 license terms, see [LICENSE-ARC42](LICENSE-ARC42).

## 🙏 Acknowledgments

- [arc42](https://arc42.org/) - The proven, practical, and pragmatic architecture template
- [Dr. Gernot Starke](https://github.com/gernotstarke) and [Dr. Peter Hruschka](https://github.com/Hruschka) - Creators of arc42
- [Model Context Protocol](https://modelcontextprotocol.io/) - The protocol enabling AI tool use, including [MCP Inspector](https://github.com/modelcontextprotocol/inspector) for testing
- [@pimzino/spec-workflow-mcp](https://www.npmjs.com/package/@pimzino/spec-workflow-mcp) - MCP server powering our Spec Driven Development workflow
- [dacli](https://github.com/docToolchain/dacli) - Documentation Access CLI for reviewing and validating architecture documentation

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/h2nguyen/Arc42-Node-MCP-Server/issues)

## 🔗 Links

- **arc42 Website**: https://arc42.org/
- **arc42 Documentation**: https://docs.arc42.org/
- **arc42 GitHub**: https://github.com/arc42
- **arc42 Examples**: https://arc42.org/examples (Additional examples are embedded within the documentation at https://docs.arc42.org/)
- **arc42 FAQ**: https://faq.arc42.org/
- **arc42 Node MCP Server on Github**: https://github.com/h2nguyen/Arc42-Node-MCP-Server
- **arc42 Node MCP Server on NPM**: https://www.npmjs.com/package/@h2nguyen/arc42-node-mcp-server/v/latest
- **MCP Specification**: https://modelcontextprotocol.io/specification/

---

**Built with ❤️ for the global software architecture community**

[![arc42](https://img.shields.io/badge/template-arc42-orange.svg)](https://arc42.org/)
[![MCP](https://img.shields.io/badge/protocol-MCP-blue.svg)](https://modelcontextprotocol.io/)

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=h2nguyen/Arc42-Node-MCP-Server&type=date&legend=top-left)](https://www.star-history.com/#h2nguyen/Arc42-Node-MCP-Server&type=date&legend=top-left)