# CLAUDE.md

## Project

Arc42 Node MCP Server — an MCP server providing AI-assisted architecture documentation following the arc42 template. Supports 11 languages and 2 output formats (AsciiDoc default, Markdown).

## Commands

```bash
npm run build          # Clean, compile TypeScript, chmod +x entry point
npm test               # Run tests (Vitest)
npm run test:coverage  # Tests with V8 coverage (80/75/90/80 thresholds)
npm run dev            # Run via tsx (dev mode)
npm run generate:arc42-help  # Regenerate src/templates/arc42-help/ from the submodule
```

## Code Conventions

- **ESM only** — all imports use `.js` extensions (e.g., `import { foo } from './bar.js'`)
- **TypeScript strict mode** — `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `noFallthroughCasesInSwitch`
- **Naming** — PascalCase classes, camelCase functions/variables, SCREAMING_SNAKE_CASE constants
- **Type imports** — use `import type { T }` for type-only imports
- **Tool modules** export four things: `Handler`, `InputSchema`, `OutputSchema` (Zod), `Description`
- **Schemas** — define with Zod in tool files, re-export from `src/tools/index.ts`

## Architecture

- **Strategy + Registry + Factory** patterns for formats (`src/templates/formats/`) and languages (`src/templates/locales/`)
- Tools live in `src/tools/`, each self-contained with handler, schemas, and description; `TOOL_REGISTRY` in `src/tools/index.ts` adds title and annotations
- Files of the workspace are only read and written through `src/workspace.ts` (locks, atomic writes, revisions, backups)
- `src/content-analysis.ts` decides whether a section is a template or own content; `arc42-status` and `arc42-check` build on it
- Server entry: `src/server.ts` (`createServer` and `startServer` using `@modelcontextprotocol/server`)
- Templates organized by locale with format-specific plugins per language
- See `docs/arc42-docs/` for architecture docs and ADRs explaining design decisions
- User guides are in `docs/` (`setup.md`, `usage.md`, `tools.md`, `configuration.md`, `troubleshooting.md`, …); `README.md` stays short and links to them. `docs/development.md` lists where to document which change

## Testing

- Tests colocated in `src/__tests__/` mirroring source structure
- Use temp directories for filesystem isolation — see `src/__tests__/fixtures/test-helpers.ts`
- Helpers: `createTestContext()`, `createTempDir()`, `createInitializedWorkspace()`, `isSuccessResponse()`, `isErrorResponse()`
- Test files: `*.test.ts`

## Key Constraints

- Node >= 24.0.0 (CI tests on 22 and 24)
- Target: ES2022, module resolution: Node16
- Do not modify `vendor/arc42-template/` (git submodule) or the generated files in `src/templates/arc42-help/`
