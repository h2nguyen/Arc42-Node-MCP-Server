# 📘 Arc42 Node MCP Server v3.1.1 - New Guides and a Working Docker Compose File

**Patch Release**

The server behaves exactly as in 3.1.0: the published JavaScript is identical. This release brings the new documentation to npm and repairs the Docker Compose file of the repository.

## ✨ Highlights

- 📘 **Short README**: it only covers the quick start and the tools, and links to a guide for everything else
- 🧭 **Troubleshooting guide**: error messages with their solutions, and setup for Claude Code
- 🐳 **Docker Compose works**: the server can write documentation, and the MCP Inspector starts

## 📖 Documentation Changes

- The details of the README moved to guides for [setup](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/docs/setup.md), [usage](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/docs/usage.md), [tools](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/docs/tools.md), [configuration](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/docs/configuration.md), the [Claude skill](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/docs/claude-skill.md), [troubleshooting](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/docs/troubleshooting.md), [Docker](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/docs/docker.md), and [development](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/docs/development.md)
- Corrected: language and format codes in tool calls are case-sensitive (`EN`, `asciidoc`). The old README said the opposite
- Corrected: `docker run` needs `-i`, otherwise the server ends at once
- The architecture documentation of the server matches the code again

## 🐛 Fixes

These fixes are in `docker-compose.yml`, which is only part of the repository, not of the npm package:

- The service `arc42-node-mcp-server` can create documentation. A volume that belonged to root covered the folder `arc42-docs`. The files are in `./test-project/arc42-docs` now
- The service `mcp-inspector` starts with Inspector 2. The server is already in its list, you only need to connect

## 🛡️ Security

- Docker Compose: the port of the MCP Inspector is only open for your own computer, and its token check is active. Before, the port was published to the local network without a token check. If you use this service, update your copy of `docker-compose.yml`
- `npm audit` reports 0 vulnerabilities

## 🚀 Upgrade

```bash
# Update to latest version
npm install -g @h2nguyen/arc42-node-mcp-server@3.1.1

# Or update in your project
npm install @h2nguyen/arc42-node-mcp-server@3.1.1
```

- No configuration or client changes are required when upgrading from 3.1.0
- **Docker Compose**: the old volume `arc42-workspace` is no longer used. The server could not write to it, so it normally holds nothing of yours. `docker volume ls` shows its full name, and `docker volume rm <name>` removes it
- If you copied the Claude skill into your project or home folder, replace that copy as well: version 3.1.1 of the skill corrects the setup for Claude Code, Cline, and NVM
- If you come from 2.x, read the [notes for 3.0.0](https://github.com/h2nguyen/Arc42-Node-MCP-Server/blob/main/release_notes/RELEASE_v3.0.0.md) first, because that version has breaking changes

## 🔗 Compatibility

- **Node.js**: 24.0.0 or higher
- **MCP SDK**: `@modelcontextprotocol/server` 2.6
- **MCP protocol**: the 2025 revisions and 2026-07-28
- **arc42 Template**: 9.1.3-EN (November 2026)
- **Claude Skill**: v3.1.1 (requires server >= 3.0.0)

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
