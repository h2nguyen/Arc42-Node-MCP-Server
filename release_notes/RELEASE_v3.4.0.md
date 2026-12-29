# 🧭 Arc42 Node MCP Server v3.4.0 - Vietnamese

**Minor Release**

The server now speaks Vietnamese, its 12th language. Xin chào!

## ✨ What's New

Choose `VI` when you create the workspace:

```
arc42-init(projectName: "Cửa hàng sách", language: "VI")
```

- **Everything in Vietnamese**, in AsciiDoc and Markdown: the templates of all 12 sections, the official arc42 help texts, the headings of architecture decisions, the workflow guide, the README, and the main document
- **Terms of the official translation.** Titles and terms follow the Vietnamese arc42 template. English terms that teams use every day, such as *runtime* and *interface*, stay English
- **`arc42-check` understands Vietnamese quality goals.** Vietnamese puts a space between syllables, not words. The check now compares terms such as "bảo mật", so it reports a goal that section 10 does not mention

The practical guidance for the assistant is still in English, as in all languages. Existing workspaces do not change.

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.4.0

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.4.0
```

- No configuration or client changes are required when upgrading from 3.x
- If you use the Claude skill, update your copy, so that it knows the new language
- If you come from 2.x, read the [notes for 3.0.0](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/release_notes/RELEASE_v3.0.0.md) first, because that version has breaking changes

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026), 9.1.3-VI (December 2026)
- **Claude Skill**: v3.4.0 (requires server >= 3.0.0, Vietnamese needs 3.4.0)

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
