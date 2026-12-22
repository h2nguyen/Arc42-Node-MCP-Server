# 🔧 Arc42 Node MCP Server v3.0.1 - Toolchain and Release Update

**Maintenance Release**

The server behaves exactly as in 3.0.0: the published JavaScript is identical. This release updates the development toolchain and changes how the package gets to npm.

## ✨ Highlights

- 🔐 **Trusted publishing**: the package is published to npm from GitHub Actions with a short-lived identity instead of a stored access token. npm shows a provenance statement, so you can verify which commit and workflow built the package
- 📦 **Current toolchain**: TypeScript 7.1, Vitest 5.1, and the latest major versions of all GitHub Actions
- 🛡️ **No known vulnerabilities**: `npm audit` reports 0, as in 3.0.0

## 🔄 Changes

| Package | From | To |
|---|---|---|
| `typescript` | 5.9 | 7.1 |
| `vitest`, `@vitest/coverage-v8` | 4.1 | 5.1 |
| `@types/node` | 22 | 24 |
| `actions/checkout`, `actions/setup-node`, `codecov/codecov-action` | v4 | v7 |

These are development dependencies. The runtime dependencies did not change.

- CI builds the server before the tests, so the MCP contract tests run there; they were skipped before
- The Docker build uses `npm ci --omit=dev` instead of the deprecated `--only=production`

## 🐛 Fixes

- `npm run dev` crashed at startup because a type was exported as a value. This only affected development, not the published package

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.0.1

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.0.1
```

No configuration or client changes are required when upgrading from 3.0.0. If you come from 2.x, read the [notes for 3.0.0](RELEASE_v3.0.0.md) first, because that version has breaking changes.

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026)
- **Claude Skill**: v3.0.0 (unchanged, requires server >= 3.0.0)

## 📖 Documentation

- [📘 README](https://github.com/h2nguyen/Arc42-Node-MCP-Server#readme) - Full setup and usage guide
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
