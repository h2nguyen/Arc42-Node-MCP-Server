# 🧭 Arc42 Node MCP Server v3.5.0 - What Comes Next

**Minor Release**

After each write, the server now tells your assistant how to go on: what to compare, and which section comes next.

## ✨ What's New

Until now, the answer after a write was only "Continue with the next section". Now it names the sections and the reasons, for example after section 4:

```
Compare with 01_introduction_and_goals: Its quality goals are the reason for the strategy
Next unfinished section: 05_building_block_view (empty). The runtime view, the deployment view, and the concepts refer to its building blocks
If the documentation is complete without it, review it with arc42-check
```

- **Sections that have to match.** `update-section`, `edit-section`, and `add-decision` name the related sections that already have content, and what to compare there. The server does not compare the statements itself
- **The next section, with a reason.** `arc42-status` and the writing tools recommend the same order. `arc42-workflow-guide` returns the whole order in `writingOrder`
- **Safer edits.** `edit-section` accepts `expectedRevision`, so an edit can be refused if somebody changed the section in the meantime
- **More places to look.** The practical guidance for section 3 also names calls in the background and downloads. For section 11, it also names missing ways back after an update, errors that are only logged, and promises in the README or the privacy policy that the code does not keep

These are suggestions. If you only want one section, tell your assistant.

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.5.0

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.5.0
```

- No configuration or client changes are required when upgrading from 3.x
- If you use the Claude skill, update your copy, so that it knows the new next steps
- If you come from 2.x, read the [notes for 3.0.0](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/release_notes/RELEASE_v3.0.0.md) first, because that version has breaking changes

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026), 9.1.3-VI (December 2026)
- **Claude Skill**: v3.5.0 (requires server >= 3.0.0, the new next steps need 3.5.0)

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
