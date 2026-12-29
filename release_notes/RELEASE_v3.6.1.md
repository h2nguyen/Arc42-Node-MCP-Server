# 🇻🇳 Arc42 Node MCP Server v3.6.1 - Smoother Vietnamese

**Patch Release**

Five Vietnamese texts read more naturally and are closer to the official arc42 translation. Nothing changes for the other languages.

## 📝 Changed

| Where | Before | Now |
|-------|--------|-----|
| Section 10, scenario PERF-1 | khi tải ở mức bình thường | trong điều kiện tải bình thường |
| Section 10, scenario MAINT-2 | một thư viện | một thư viện phụ thuộc (dependency) |
| Description of section 9 | trọng yếu | có quy mô lớn |
| Workflow guide, step 3 | để lấy mẫu chi tiết | để tạo mẫu chi tiết |
| Workflow guide, section 9 | và lý do của chúng | kèm theo lý do |

Existing documentation stays as it is. The tools still recognize the previous sentences as template text.

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.6.1

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.6.1
```

- No configuration or client changes are required when upgrading from 3.x
- The Claude skill has not changed since 3.6.0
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
