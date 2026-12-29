# 🔎 Arc42 Node MCP Server v3.6.0 - Do the Sections Match?

**Minor Release**

`arc42-check` now compares more sections with each other, and gives your assistant questions to answer with the code.

## ✨ What's New

- **Quality goals and strategy.** The check warns if the solution strategy (section 4) does not mention a quality goal from section 1. Until now, it only looked at the quality requirements in section 10
- **External partners and building blocks.** It warns if the building block view (section 5) does not mention a partner from the context table in section 3. People such as users and stakeholders are left out
- **Questions for the review.** Whether a statement is true can only be seen in the code. The check now returns questions with the names from your documentation:

```
Does the code really contain an approach for each quality goal (Performance, Security), and does section 4 describe it?
Does every top-level folder or package of the source code belong to a building block, and does each building block still exist?
```

- **Hints for empty sections.** If section 4, 5, or 10 is still empty, the check names the quality goals or partners that it should cover

The comparisons work in all 12 languages and in both formats. They look for names only, and rather miss a gap than give a false warning.

## 🐛 Fixed

- Quality goals were read from the wrong column if a table cell contained only a dash, or spanned several rows or columns
- Points below a quality goal in a list no longer count as goals of their own
- "Tests" now counts as a mention of the goal "Testability", "scale" of "Scalability", and accordingly in other languages. "Interface" no longer counts as a mention of the goal "Internationalization"

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.6.0

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.6.0
```

- No configuration or client changes are required when upgrading from 3.x
- If you use the Claude skill, update your copy, so that it knows the questions
- If you come from 2.x, read the [notes for 3.0.0](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/release_notes/RELEASE_v3.0.0.md) first, because that version has breaking changes

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026), 9.1.3-VI (December 2026)
- **Claude Skill**: v3.6.0 (requires server >= 3.0.0, the questions need 3.6.0)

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
