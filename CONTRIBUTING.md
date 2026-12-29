# Contributing to Arc42 Node MCP Server

Thank you for your interest in contributing to the Arc42 Node MCP Server! This project serves the global software architecture community, and we welcome contributions from developers worldwide.

## Code of Conduct

This project follows a code of conduct that all contributors are expected to adhere to. Please be respectful, inclusive, and professional in all interactions.

## How to Contribute

### Reporting Bugs

- Check if the bug has already been reported in [Issues](https://github.com/h2nguyen/Arc42-Node-MCP-Server/issues)
- If not, create a new issue with a clear title and description
- Include steps to reproduce, expected behavior, and actual behavior
- Add relevant logs, screenshots, or code snippets

### Suggesting Enhancements

- Check existing [Issues](https://github.com/h2nguyen/Arc42-Node-MCP-Server/issues) for similar suggestions
- Create a new issue describing the enhancement
- Explain why this enhancement would be useful
- Provide examples of how it would work

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Set up development environment**:
   ```bash
   git clone --recurse-submodules https://github.com/<your-username>/Arc42-Node-MCP-Server.git
   cd Arc42-Node-MCP-Server
   npm install
   ```

3. **Make your changes**:
   - Write clear, documented code
   - Follow the existing code style
   - Add tests for new features
   - Update documentation as needed

4. **Test your changes**:
   ```bash
   npm run build
   npm run test:coverage -- --run
   ```

   [Development](docs/development.md) explains the commands, the tests, and what CI checks. To call the tools by hand, use the [MCP Inspector](docs/mcp-inspector-testing.md).

5. **Commit your changes**:
   - Use clear, descriptive commit messages
   - Follow conventional commits format: `feat:`, `fix:`, `docs:`, etc.
   - Reference issue numbers when applicable

6. **Push and create PR**:
   - Push your branch to your fork
   - Create a Pull Request with a clear description
   - Link related issues
   - Wait for review

## Development Guidelines

### Project Structure

```
Arc42-Node-MCP-Server/
├── src/
│   ├── index.ts, server.ts   # Entry point and MCP server
│   ├── workspace.ts          # The only access to documentation files
│   ├── tools/                # One file per tool, and the tool registry
│   ├── templates/            # Templates per language and format, arc42 help texts
│   └── __tests__/            # Tests, mirroring the structure of src/
├── docs/                     # Guides for users and developers
│   └── arc42-docs/           # Architecture documentation of this server
├── .claude/skills/           # Claude skill for users of the server
├── release_notes/            # Notes for each GitHub release
├── scripts/                  # Generation of the arc42 help texts
└── vendor/arc42-template/    # Official arc42 template (Git submodule)
```

The [building block view](docs/arc42-docs/sections/05_building_block_view.adoc) describes the modules in detail, and the [architecture decisions](docs/arc42-docs/sections/09_architecture_decisions.adoc) the reasons behind them.

### Code Style

- Use TypeScript with strict mode
- Follow existing naming conventions
- Add JSDoc comments for public APIs
- Use async/await for asynchronous code
- Handle errors gracefully

### Adding a New Tool

1. Create a new file in `src/tools/` (e.g., `my-tool.ts`)
2. Define schemas, description, and handler:
   ```typescript
   import { z } from 'zod';
   import type { ToolContext, ToolResponse } from '../types.js';
   import { responseSchema, targetFolderSchema } from './schemas.js';

   export const myToolDescription = 'What the tool does and when to use it';

   export const myToolInputSchema = {
     param: z.string().describe('What the parameter means'),
     targetFolder: targetFolderSchema
   };

   export const myToolOutputSchema = responseSchema({ result: z.string() });

   export async function myToolHandler(
     args: { param: string; targetFolder?: string },
     context: ToolContext
   ): Promise<ToolResponse> {
     // Read and write workspace files only through src/workspace.ts
     return { success: true, message: 'What happened', data: { result: args.param } };
   }
   ```

3. Add it to `TOOL_REGISTRY` in `src/tools/index.ts` with title and annotations
4. Add tests in `src/__tests__/tools/`
5. Document it in `docs/tools.md`, the tool table of the README, the skill, `docs/mcp-inspector-testing.md`, and sections 3 and 5 of the architecture documentation

### Changing a Template

Each language has its templates in `src/templates/locales/<language>/`, one file per format: `templates-asciidoc.ts` and `templates-markdown.ts`.

1. Follow the structure of the official arc42 template
2. Make the same change in both formats, and in all other languages if it concerns the structure. The English AsciiDoc template is the reference, and `template-structure.test.ts` compares the others with it
3. Add the previous text to `src/templates/previous-templates/<language>.ts`, and a previous title to `index.ts` in the same folder, so that the tools still recognize unfinished sections in existing projects
4. Write a placeholder that stands alone in italics: `_[Describe the decision]_`. AsciiDoc does not show a line that is only `[text]`
5. Test it with the `generate-template` tool

The official help texts in `src/templates/arc42-help/` are generated. See [Updating the arc42 template](docs/development.md#updating-the-arc42-template).

### Testing

- Write unit tests for new functionality
- Run tests with `npm test`, which watches for changes
- Check coverage with `npm run test:coverage`
- Test with real MCP clients (Claude, Cursor)
- Verify documentation is generated correctly
- Check error handling

## Documentation

- Update the guides in `docs/` for user-facing changes. [This table](docs/development.md#documentation) shows where to describe what
- Keep README.md short, and link to the guides
- Add JSDoc comments for code
- Update CHANGELOG.md
- Include examples for new features

## Release Process

Maintainers publish releases as described in [Release flow](docs/release-flow.md). A version tag on `main` starts the CI workflow, which publishes the package to npm.

## Questions?

- Open an [issue](https://github.com/h2nguyen/Arc42-Node-MCP-Server/issues)
- Check the arc42 documentation: https://docs.arc42.org/

## License

By contributing, you agree that your contributions will be licensed as follows:
- **Software Code**: Apache License 2.0
- **arc42 Template Content**: Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)

See [NOTICE](NOTICE) and [LICENSE-ARC42](LICENSE-ARC42) for more details on third-party content.

## Acknowledgments

Thank you for contributing to the Arc42 Node MCP Server and supporting the global software architecture community!
