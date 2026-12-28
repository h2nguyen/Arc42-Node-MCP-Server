# 📝 Arc42 Node MCP Server v3.1.2 - Templates and Titles as in the Current arc42 Template

**Patch Release**

This release brings our templates back in line with the official arc42 template, in all 11 languages and in both formats. If you document in a language other than English, the README and the main document are now in your language, too.

## 🐛 Fixes

### Section titles of the arc42 template

56 of 132 section titles differed from the official ones. In some languages, AsciiDoc and Markdown even had different titles for the same section. Only German matched completely. Templates, new section files, workflow guides, README, and links now use the official titles. Some examples:

| Language | Section | Until 3.1.1 | Now |
|---|---|---|---|
| English | 11 | Risks and Technical Debt | Risks and Technical Debts |
| French | 5 | Vue des Blocs de Construction | Vue en Briques |
| Spanish | 9 | Decisiones de Arquitectura (AsciiDoc) | Decisiones de Diseño |
| Ukrainian | 6 | Вигляд часу виконання | Рантайм представлення |
| Chinese | 1 | 简介和目标 | 引言与目标 |

A test now compares all titles with the arc42 template, so that they stay up to date.

### README and main document in your language

`arc42-init` wrote both files in English, whatever language you chose. Now the title, introduction, table of contents, and the text about arc42 are in the language of the workspace. The README also names all current tools.

### Stakeholder table in section 1

| Role | The template asked for | It asks now for |
|---|---|---|
| Product Owner | What they expect from the architecture | Requirements overview and quality goals (section 1) |
| Development Team | What they need to know | Building blocks and runtime scenarios (sections 5 and 6) |
| Operations | Deployment and operations concerns | Deployment view, and concepts for monitoring and logging (sections 7 and 8) |
| Management (new) | - | Reasons for decisions, and risks (sections 9 and 11) |
| End Users (removed) | User experience expectations | - |

The current English arc42 template clarifies that this table names what each person needs from the *documentation*, and does not repeat their requirements for the system. The entries are examples in placeholders. Replace them with the needs of your stakeholders. What end users expect from the system belongs in the quality goals and in section 10.

### Russian workflow guide

The Markdown version lists all 11 languages. It named only three.

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.1.2

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.1.2
```

- No configuration or client changes are required when upgrading from 3.1.x
- **Existing documentation stays as it is.** The server does not change your files. It still recognizes the titles, tables, and generated files of earlier versions
- If you want to follow the current arc42 template, ask your assistant to review the section titles and the stakeholder table in section 1
- If you come from 2.x, read the [notes for 3.0.0](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/release_notes/RELEASE_v3.0.0.md) first, because that version has breaking changes

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026)
- **Claude Skill**: v3.1.1 (unchanged, requires server >= 3.0.0)

## 📖 Documentation

- [📘 README](https://github.com/h2nguyen/Arc42-Node-MCP-Server#readme) - Quick start, with links to all guides
- [📋 Changelog](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/CHANGELOG.md) - All changes of this release
- [🏛️ Architecture Documentation](https://github.com/h2nguyen/Arc42-Node-MCP-Server/tree/main/docs/arc42-docs) - arc42 documentation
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
