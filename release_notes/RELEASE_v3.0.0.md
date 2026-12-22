# 🚀 Arc42 Node MCP Server v3.0.0 - Safe Writes and Leaner Responses

**Major Release with Breaking Changes**

Agents could lose work with earlier versions: when several calls wrote to the same section at once, most of the text disappeared. This release makes writes safe, shrinks the responses, adds three tools, and moves to MCP SDK v2. Response fields have changed, so read the breaking changes below if a script or client of yours reads them. Existing workspaces keep working, except for those reached through a link that leads out of the project.

## ✨ Highlights

- 🔒 **Safe writes** - locks across server processes, atomic replacement, and backups of replaced content
- 🆕 **Three new tools** - `edit-section`, `add-decision`, and `arc42-check`
- 📉 **Leaner responses** - one `arc42-status` response takes 1,031 characters instead of 8,664
- 📖 **Official arc42 help texts** - in all 11 languages, returned by `generate-template`
- ⚙️ **MCP SDK v2 and Zod 4** - server instructions, tool annotations, and structured output
- 📦 **5 dependency packages instead of 120** in an installation

## 🆕 What's New

### New tools

| Tool | Purpose |
|------|---------|
| `edit-section` | Replaces exact text without sending the whole section |
| `add-decision` | Adds an ADR with the next number and localized headings |
| `arc42-check` | Finds open placeholders, leftover template examples, missing parts, quality goals without a requirement, incomplete or duplicate ADRs, broken links, and markup of the wrong format |

### Safe writes

- Of 10 parallel appends to one section, all 10 are kept. In 2.3.1, 1 or 2 survived.
- `get-section` returns a `revision`. Pass it to `update-section` as `expectedRevision`, and the server refuses to overwrite a section that changed in the meantime.
- Without `expectedRevision`, replacing written content keeps the previous version in `arc42-docs/.backup/sections/`.
- `arc42-init` with `force: true` moves the previous files to `arc42-docs/.backup/` instead of overwriting them.

### Templates and languages

- The arc42 template moves from 9.0 to 9.1.3 for English. Other languages follow what arc42 publishes for them.
- Czech, Ukrainian, and Chinese have complete Markdown templates.
- The AsciiDoc main document includes all sections and renders as one document.

## ⚠️ Breaking Changes

| Change | Migration |
|--------|-----------|
| `arc42-status`: `exists`, `completeness`, and `overallCompleteness` are gone | Use `state` per section (`missing`, `empty`, `template`, `in-progress`, `written`) and the counts in `progress` |
| `arc42-status`: title, path, and modification date of a section are no longer sent by default | Pass `detail: "full"` |
| `arc42-status` and `arc42-workflow-guide`: `language` is a code such as `"DE"` instead of an object; in `arc42-status`, so is `format` | Read the value directly instead of `language.code` or `format.code` |
| `get-section`: `sectionTitle` is now `title`; `sectionDescription` is gone, and `metadata` only holds path, modification date, word count, and size | Read `title` and `format` at the top level |
| `update-section` no longer returns `sectionTitle`, and `arc42-init` no longer returns `config` | Use `section`, or read `config.yaml` |
| `generate-template`: `metadata.title` is now `title`; `metadata`, `formatName`, and `fileExtension` are gone | Read `title` and `format` |
| `availableLanguages`, `availableFormats`, `supportedFormats`, and `defaultFormat` are gone | The input schemas of the tools list the supported values |
| `generate-template` and `arc42-workflow-guide` follow language and format of the workspace instead of defaulting to English AsciiDoc | Pass `language` and `format` to get something else |
| Unknown parameters are rejected instead of ignored | Remove them from the call |
| A relative `targetFolder` is refused | Pass an absolute path |
| Links that lead out of the project are refused, including a linked `arc42-docs` folder | Pass the folder that contains the real `arc42-docs` as `targetFolder` |

## 🛡️ Security

- A cloned project may contain links that somebody else placed there. The tools refuse to work when the `arc42-docs` folder, or a file or folder they use in it, is a link to a place outside the project. Links inside the project still work.
- `npm audit` reports no vulnerabilities (before: 11, of which 2 critical).

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.0.0

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.0.0
```

If you copied the Claude skill into your project or home folder, replace that copy as well: version 3.0.0 of the skill describes the new tools.

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026)
- **Claude Skill**: v3.0.0 (requires server >= 3.0.0)

Windows and network drives were not tested for this release.

## 📖 Documentation

- [📘 README](https://github.com/h2nguyen/Arc42-Node-MCP-Server#readme) - Full setup and usage guide
- [📋 Changelog](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/CHANGELOG.md) - All changes of this release
- [🏛️ Architecture Documentation](https://github.com/h2nguyen/Arc42-Node-MCP-Server/tree/main/docs/arc42-docs) - arc42 documentation, with ADR-015 to ADR-017 on the decisions behind this release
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
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
