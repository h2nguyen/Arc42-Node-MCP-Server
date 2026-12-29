# 📝 Arc42 Node MCP Server v3.2.0 - One Template Structure for All Languages

**Minor Release**

The templates are now the same in all 11 languages and in both formats. Until now, the headings and tables you got depended on the language and format you chose.

## ✨ What Changed

### The same structure everywhere

The compact structure of the English AsciiDoc templates is the standard, because it is closer to arc42.

| Templates | Until 3.1.2 | Now |
|---|---|---|
| Markdown in English, German, Spanish, French, Italian, Dutch, and Portuguese | Much longer, for example 25 headings in section 8 | 8 headings in section 8, over a third fewer lines in total |
| Russian, both formats | A structure of its own | New texts with the common structure |
| German AsciiDoc | Sections 5 and 7 differed | Same as the others |
| Czech, Ukrainian, and Chinese, and the other AsciiDoc templates | Already compact | Only the addition in section 7 |

Many headings that arc42 does not have, such as "Success Criteria" in section 1, are gone from the templates. You can still use them in your documentation. arc42 allows you to add what you need.

The Markdown templates now show example diagrams in PlantUML, as the AsciiDoc templates do. GitHub displays PlantUML in Markdown as code. If you want to see the diagrams there, ask your assistant to write them in Mermaid.

### Mapping of building blocks to infrastructure

Section 7 asks which building block runs on which infrastructure element. This part belongs to arc42, but only our German AsciiDoc template had it.

### Placeholders are visible in rendered AsciiDoc

AsciiDoc took placeholders that stand alone, such as `[Why this deployment architecture was chosen]`, as attributes of the next block and did not show them. In section 7, Asciidoctor even reported an error. They are written in italics now, like the placeholders of arc42.

### Under the hood

A test compares headings, tables, and diagrams of all languages and formats, so that they stay the same. The Dutch and Spanish templates have a few spelling corrections.

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.2.0

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.2.0
```

- No configuration or client changes are required when upgrading from 3.1.x
- **Existing documentation stays as it is.** The server does not change your files, and it still recognizes sections that were started with an earlier template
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
