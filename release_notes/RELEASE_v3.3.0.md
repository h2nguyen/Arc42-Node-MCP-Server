# 🧭 Arc42 Node MCP Server v3.3.0 - Practical Guidance for Every Section

**Minor Release**

Until now, `generate-template` explained what belongs into a section. Now it also tells your assistant how to get there, so that it writes useful content instead of filling in a form.

## ✨ What's New

`generate-template` returns the new field `practicalGuidance` for each of the 12 sections:

| Field | Content | Example from section 3, Context and Scope |
|---|---|---|
| `whereToLook` | Places in a code base that usually hold the facts, and what to ask the user | API clients, SDK imports, and webhooks: systems that are called or that call |
| `selfCheck` | Questions to answer before the section is saved | Does every interface state its purpose and the data that is exchanged? |
| `relatedSections` | Sections that have to match this one, with the reason | Section 5: Level 1 has to show the same external interfaces |
| `tips` | Selected tips from [docs.arc42.org](https://docs.arc42.org) with title and link | [Tip 3-9: Show all (all!) external interfaces!](https://docs.arc42.org/tips/3-9/) |

- **Works with all 11 languages.** The practical guidance itself is always in English, because it is written for the assistant. Your documentation stays in the language of the workspace, and so do the template and the official arc42 help texts
- **Short.** It adds less than 2000 characters per section. With `include: "template"`, you get only the template
- **Claude skill.** Version 3.3.0 of the skill explains how to use it

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.3.0

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.3.0
```

- No configuration or client changes are required when upgrading from 3.x
- If you use the Claude skill, update your copy to get the new workflow
- If you come from 2.x, read the [notes for 3.0.0](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/release_notes/RELEASE_v3.0.0.md) first, because that version has breaking changes

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026)
- **Claude Skill**: v3.3.0 (requires server >= 3.0.0, practical guidance needs 3.3.0)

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
