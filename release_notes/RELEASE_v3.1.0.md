# 📁 Arc42 Node MCP Server v3.1.0 - Documentation in Your Own Folder

**Minor Feature Release**

Earlier versions only worked with a folder named `arc42-docs/`. If a project kept its documentation in `arc42/` or `docs/architecture/`, the tools could not read or write it: they answered "workspace not initialized", and `arc42-init` created a second, empty documentation next to the real one. The tools now find such documentation without any configuration. Documentation in `arc42-docs/` works as before.

## ✨ Highlights

- 🔎 **Finds existing documentation** in the usual folders, without configuration
- 📂 **`docsFolder`** on `arc42-init` creates new documentation in one of the usual folders
- ⚙️ **`--docs-folder`** sets any other folder of the project when the server starts
- 🛡️ **Your own files stay**: `arc42-init` no longer replaces a README or main document that it did not create

## 🆕 What's New

### Existing documentation

If `arc42-docs/` has no documentation, the tools look in these folders of the project:

`arc42`, `docs/arc42`, `docs/arc42-docs`, `docs/architecture`, `architecture`, and the project folder itself

A folder counts if it has at least one section file with an arc42 name, such as `sections/01_introduction_and_goals.adoc` or `.md`. If several folders match, the tools ask which one to use instead of guessing.

### Choosing the folder

| You want to | Do this |
|---|---|
| Create documentation in one of the named folders above | Pass it to `arc42-init`, for example `docsFolder: "docs/architecture"`. The other tools find it by themselves |
| Use any other folder of the project, or the project folder itself (`.`) | Start the server with `--docs-folder <folder>`. Every client that works on the project needs the same option |
| Work with documentation anywhere else | Pass its folder as `targetFolder`, whatever its name is |

```json
"args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project", "--docs-folder", "documentation/software"]
```

### More information in the responses

- `arc42-status` warns if there is documentation in one of the folders above that is not in use
- `arc42-check` reports the folder it checked as `workspaceRoot`

## 🔄 Changed Behavior

No tool or parameter was renamed or removed. These cases behave differently than in 3.0.1:

| Case | 3.0.1 | 3.1.0 |
|---|---|---|
| `arc42-init` in a project with documentation in one of the folders above | Created a second workspace in `arc42-docs/` | Refuses and names the existing documentation |
| `arc42-init` finds a README or main document that it did not create | Replaced or removed it after a backup in `.backup/` | Leaves it as it is and names it in `warnings` |
| Several of the folders above have documentation, but `arc42-docs/` does not | `generate-template` and `arc42-workflow-guide` worked, the other tools answered "not initialized" | Every tool asks which folder to use |
| Unknown command line option | Ignored after the project path, otherwise taken for the project path | The server does not start and names the option |

## 🛡️ Security

- The check for links that lead out of the project also covers the parent folders of documentation that does not exist yet. As in 3.0.1, a `targetFolder` may still lead to a folder named `arc42-docs` through a linked folder (see ADR-018)
- `npm audit` reports 0 vulnerabilities

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.1.0

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.1.0
```

- **Empty second documentation**: if an earlier version created an empty `arc42-docs/` next to your real documentation, delete it after you have checked that it holds nothing of yours. `arc42-docs/` comes first as long as it exists, and only `arc42-status` warns about the other folder
- **Command line options**: remove options that the server does not know from your client configuration. 3.0.1 ignored them after the project path, 3.1.0 does not start
- **Teams**: before you use `docsFolder` or `--docs-folder`, update the server of everybody who works on the project. Version 3.0 only knows `arc42-docs/`
- If you made a link named `arc42-docs` to a folder of the same project, it still works. If the folder is one of those above, you can remove the link
- If you copied the Claude skill into your project or home folder, replace that copy as well: version 3.1.0 of the skill describes the documentation folder
- If you come from 2.x, read the [notes for 3.0.0](RELEASE_v3.0.0.md) first, because that version has breaking changes

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026)
- **Claude Skill**: v3.1.0 (requires server >= 3.0.0; `docsFolder` and `--docs-folder` need 3.1.0)

Windows and network drives were not tested for this release.

## 📖 Documentation

- [📘 README](https://github.com/h2nguyen/Arc42-Node-MCP-Server#readme) - Full setup and usage guide, with the documentation folder under "Option 3"
- [📋 Changelog](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/CHANGELOG.md) - All changes of this release
- [🏛️ Architecture Documentation](https://github.com/h2nguyen/Arc42-Node-MCP-Server/tree/main/docs/arc42-docs) - arc42 documentation, with ADR-018 on the decision behind this release
- [🤝 Contributing](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/CONTRIBUTING.md) - How to contribute

## 📄 License

This project is licensed under **Apache License 2.0**. The arc42 template material is used under **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**.

## 🙏 Acknowledgments

- [arc42](https://arc42.org/) - The proven architecture documentation template
- [Dr. Gernot Starke](https://github.com/gernotstarke) & [Dr. Peter Hruschka](https://github.com/Hruschka) - Creators of arc42
- [Model Context Protocol](https://modelcontextprotocol.io/) - Enabling AI tool integration

---

**Built with ❤️ for the global software architecture community**

[![arc42](https://img.shields.io/badge/template-arc42-orange.svg)](https://arc42.org/)
[![MCP](https://img.shields.io/badge/protocol-MCP-blue.svg)](https://modelcontextprotocol.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.1-blue.svg)](https://www.typescriptlang.org/)
