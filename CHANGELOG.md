# Changelog

All notable changes to the arc42 MCP Server will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.6.1] - 2026-12-29

### Changed
- Five Vietnamese texts read more naturally and are closer to the official arc42 translation: two example scenarios in section 10, two sentences in the workflow guide, and the description of section 9. Sections that still contain the previous sentences are recognized as templates

## [3.6.0] - 2026-12-29

### Added
- `arc42-check` warns if section 4 does not mention a quality goal from section 1 (`goal-without-approach`)
- `arc42-check` warns if section 5 does not mention an external partner from the context table in section 3 (`partner-without-building-block`). People are left out: actors in the diagrams of section 3, stakeholders from section 1, and names such as "End users", in all 12 languages
- `arc42-check` returns `questions` that need judgment, with the names of the quality goals and partners. The agent answers them with the code. They only ask about sections with own content
- Findings from a comparison name the other section in `comparedWith`, and appear if one of the two sections is requested
- If section 4, 5, or 10 is empty or missing, the finding names the quality goals or partners that it should cover
- The Claude skill 3.6.0 explains the questions. It still works with server version 3.0.0 or later

### Fixed
- `arc42-check` read quality goals from the wrong column if a cell of the table contained only a dash, if cells spanned several rows or columns, or if the table had other priorities than numbers and high, medium, low
- `arc42-check` took the points below a quality goal in a list for goals of their own
- `arc42-check` did not recognize "tests" for the goal "Testability", "scale" for "Scalability", or "safe" for "Safety", and accordingly in other languages
- `arc42-check` accepted "Interface" as a mention of the goal "Internationalization"

## [3.5.0] - 2026-12-29

### Added
- After a write, `update-section`, `edit-section`, and `add-decision` name in `nextSteps` the related sections that have to match, with what to compare there, and the next unfinished section with the reason why it follows
- `arc42-status` gives the reason for the section it recommends
- `arc42-workflow-guide` returns the recommended order of the sections with reasons in the new field `writingOrder`. A test keeps the order the same in the tools, the Claude skill, and the user guide
- `edit-section` accepts `expectedRevision` from `get-section`, like `update-section`. It refused the parameter before
- `generate-template` names more places to look for facts: for section 3 calls at startup or in the background, and downloads; for section 11 the way back after an update, errors that are only logged, and promises that the code does not keep. Sections 5 and 9 name each other as related
- The Claude skill 3.5.0 explains the new next steps. It still works with server version 3.0.0 or later

### Changed
- `add-decision` no longer always asks to update sections 4 and 5. It names them for comparison if they have content

## [3.4.0] - 2026-12-29

### Added
- **Vietnamese (`VI`)** as the 12th language, in AsciiDoc and Markdown: templates of all 12 sections, official arc42 help texts (9.1.3-VI), ADR headings, workflow guide, README, and main document. Titles and terms follow the Vietnamese translation of the arc42 template
- `arc42-check` compares quality goals and ADR headings in Vietnamese by whole terms such as "bảo mật". By single syllables, almost every goal would count as covered

### Changed
- The arc42 template submodule contains the Vietnamese translation. The help texts of the other 11 languages are unchanged

## [3.3.0] - 2026-12-29

### Added
- `generate-template` returns practical guidance for all 12 sections in the new field `practicalGuidance`
  - `whereToLook`: places in a code base that usually hold the facts, and what to ask the user
  - `selfCheck`: questions to answer before the section is saved
  - `relatedSections`: sections that have to match this one, with the reason
  - `tips`: 47 selected tips from docs.arc42.org with title and link (CC BY-SA 4.0)
- The practical guidance is in English for all languages, because it is written for the agent. `include: "template"` leaves it out
- The Claude skill 3.3.0 explains how to use the practical guidance. It still works with server version 3.0.0 or later

### Changed
- The next steps of `generate-template` and the instructions of the server ask for the self-check before a section is saved

## [3.2.0] - 2026-12-29

### Changed
- The templates have the same headings, tables, and diagrams in all 11 languages and in both formats. The compact structure of the English AsciiDoc templates is the standard, because it is closer to arc42
  - Markdown templates in English, German, Spanish, French, Italian, Dutch, and Portuguese have over a third fewer lines. Many headings that arc42 does not have, such as "Success Criteria" in section 1, are gone
  - The Russian templates have new texts in both formats
  - The German AsciiDoc templates of sections 5 and 7 match the other languages
- Existing documentation stays as it is. `arc42-status` and `arc42-check` still recognize sections of all earlier templates

### Added
- Section 7 has a part for the mapping of building blocks to infrastructure, as in the arc42 template. Only the German AsciiDoc template had it
- A test compares the structure of the templates in all languages and formats

### Fixed
- Placeholders that stand alone, such as the motivation in section 7, are visible in rendered AsciiDoc. Before, AsciiDoc took them as attributes of the next block, and Asciidoctor reported an error in section 7
- Spelling in the Dutch and Spanish templates

## [3.1.2] - 2026-12-28

### Fixed
- The stakeholder table in the template of section 1 asks what each stakeholder needs from the documentation, as the current English arc42 template does. It used to ask for expectations of the architecture, and for the user experience that end users expect. This applies to all 11 languages and both formats. Sections with the previous table are still recognized as unfinished
- Section titles are the ones of the arc42 template in all languages and both formats. 56 of 132 differed, and in some languages AsciiDoc and Markdown had different titles for the same section. Only German matched completely. In English, section 11 is now "Risks and Technical Debts". The titles of the parts of sections 1, 3, and 10 match as well
- `arc42-init` writes the README and the main document in the language of the workspace. Both were in English for every language
- The links to docs.arc42.org in the French and Portuguese AsciiDoc templates have French and Portuguese titles
- The Russian Markdown workflow guide lists all 11 languages. It named only three
- Architecture documentation: section 8 names the method that delivers the templates correctly

### Changed
- `npm run update:arc42` names the languages that changed, and a test compares all titles with the arc42 template

## [3.1.1] - 2026-12-28

### Fixed
- Docker Compose: the service `arc42-node-mcp-server` can create documentation. A volume that belonged to root covered `arc42-docs`. The files are in `./test-project/arc42-docs` now, as with the other services
- Docker Compose: the service `mcp-inspector` starts with Inspector 2. The server is already in its list, you only need to connect

### Security
- Docker Compose: the port of the MCP Inspector is only open for the own computer, and its token check is active. Before, the port was published to the local network without a token check

### Documentation
- The README is a short entry point now. The details moved to guides in `docs/`: setup, usage, tools, configuration, Claude skill, troubleshooting, Docker, and development
- New: setup for Claude Code, the required Node.js version, and a list of error messages with their solutions
- Corrected: language and format codes in tool calls are case-sensitive, `docker run` needs `-i`, there is no live reload and no ESLint, and the server has nine tools, not six
- The guide for the MCP Inspector describes version 2
- The Claude skill 3.1.1 describes the error text for wrong parameters and corrects the setup for Claude Code, Cline, and NVM. It still works with server version 3.0.0 or later
- The architecture documentation matches the code again, among others the CI pipeline, the Docker image, error handling, the domain model, and the names of files and functions. Its main document includes all sections

## [3.1.0] - 2026-12-23

### Added
- **Documentation in other folders than `arc42-docs/`**: the tools find existing documentation in `arc42`, `docs/arc42`, `docs/arc42-docs`, `docs/architecture`, `architecture`, and the project folder itself without any configuration, if it has the layout `sections/01_introduction_and_goals.adoc` or `.md`. Until now, such projects needed a link
  - `arc42-init` accepts `docsFolder` and creates the documentation in one of the named folders
  - The server option `--docs-folder` replaces `arc42-docs` as the preferred folder by any other folder of the project
  - `targetFolder` accepts the documentation folder itself, whatever its name is
  - If the preferred folder has no documentation and several others do, the tools ask instead of guessing. `arc42-status` names documentation in these folders that is not in use
- `arc42-check` reports the folder it checked as `workspaceRoot`

### Changed
- `arc42-init` does not create a second workspace in a project that has documentation in one of the folders above
- `arc42-init` leaves a README or main document of somebody else as it is, also with `force`, and names it in `warnings`. It used to replace or remove the file and keep a backup
- The server does not start with an unknown command line option. It used to ignore the option after the project path, and otherwise took it for the project path
- The Claude skill 3.1.0 describes the documentation folder. It still works with server version 3.0.0 or later

### Removed
- The folder `.spec-workflow/` with old planning documents is no longer part of the repository, and the README no longer describes that workflow. The npm package never contained the folder

### Security
- The check for links that lead out of the project also covers the parent folders of documentation that does not exist yet. As before, a `targetFolder` may lead to a folder named `arc42-docs` through a linked folder

## [3.0.1] - 2026-12-22

### Changed
- Development toolchain: TypeScript 5.9 → 7.1, Vitest and `@vitest/coverage-v8` 4.1 → 5.1, `@types/node` 22 → 24 (the minimum Node.js version). The compiled JavaScript does not change
- `tsconfig.json` names the Node.js types, because TypeScript no longer includes all `@types` packages by default
- CI: `actions/checkout`, `actions/setup-node`, and `codecov/codecov-action` v4 → v7. The old versions target Node.js 20, which GitHub has deprecated
- The Docker build uses `npm ci --omit=dev` instead of the deprecated `--only=production`
- CI builds the server before the tests, so the MCP contract tests run there; they were skipped without `dist/`
- Releases are published to npm with trusted publishing (OIDC) instead of an access token, and carry a provenance statement. `docs/release-flow.md` describes the setup

### Fixed
- `npm run dev` crashed at startup because a type was exported as a value

## [3.0.0] - 2026-12-22

### Breaking
- **Leaner responses**: `language` and `format` are codes instead of objects. `arc42-status` reports a `state` per section instead of `exists` and `completeness`; `detail: "full"` adds title, path, revision, and open points. `availableLanguages`, `supportedFormats`, `metadata.title`, and similar repetitions are gone; `generate-template` returns `title` directly
- **No more completeness percentage**: it counted words, so an untouched template reached 97% and a finished glossary 18%. The new states tell template text from own content
- `arc42-workflow-guide` and `generate-template` follow language and format of the workspace; they used to return English AsciiDoc unless told otherwise
- Unknown parameters are rejected instead of ignored, and a relative `targetFolder` is refused

### Added
- **`edit-section`**: replace exact text without sending the whole section
- **`add-decision`**: adds an ADR with the next number and localized headings
- **`arc42-check`**: finds open placeholders, leftover template examples, missing parts, quality goals without a requirement, incomplete or duplicate ADRs, broken links, and markup of the wrong format
- **Official arc42 help texts** in all 11 languages, returned by `generate-template` and included in the npm package. They are generated from the submodule (`npm run generate:arc42-help`, `npm run check:arc42-help`)
- Server instructions, tool titles, read-only and destructive hints, output schemas, and structured content
- `update-section` accepts `expectedRevision` and refuses to overwrite a section that changed since it was read
- The AsciiDoc main document includes all sections and renders as one document
- Complete Markdown templates for Czech, Ukrainian, and Chinese

### Changed
- MCP SDK 1.x → `@modelcontextprotocol/server` 2.6, Zod 3 → 4. The server speaks the 2025 protocol revisions and 2026-07-28
- arc42 template 9.0 → 9.1.3 (EN; other languages as published upstream). Section 10 starts with "Quality Requirements Overview" where upstream does, and refers to ISO 25010:2023
- Russian AsciiDoc templates have the same structure as the Markdown ones; the help texts moved into the guidance

### Fixed
- **Lost updates**: parallel writes to a section overwrote each other (of 10 parallel appends, 2 survived). Writes are now atomic and locked, also across several server processes
- Replacing written content without `expectedRevision` keeps a backup of the previous version
- Files that are not encoded in UTF-8 are no longer damaged by a write; the tools refuse and say why
- `arc42-init` with `force: true` moves the previous files to a backup and no longer leaves section files of the old format behind
- Project names such as `Shop: Checkout` or `#1 Platform` broke `config.yaml`. Language and format of such files are recovered, and the tools report the problem
- `arc42-init` works in an existing but empty `arc42-docs` folder
- Missing accents and umlauts in the German, Spanish, and Czech AsciiDoc and the Italian Markdown templates; broken links in the Czech ones

### Removed
- Unused dependencies `chokidar` and `gray-matter`

### Security
- The tools refuse to work when the `arc42-docs` folder or a file or folder they use in it is a link to a place outside the project. Links inside the project still work. For documentation in another place, pass its folder as `targetFolder`
- `npm audit` reports no vulnerabilities (before: 11, of which 2 critical). An installation contains 5 dependency packages instead of 120

## [2.3.1] - 2026-07-29

### Security
- Bumped the `npm_and_yarn` group (10 updates): `vitest` 4.0.18 → 4.1.10, `vite` 7.3.3 → 8.1.5, `hono` 4.12.18 → 4.12.32, `@hono/node-server` 1.19.14 → 2.0.12, `body-parser` 2.2.2 → 2.3.0, `qs` 6.14.2 → 6.15.3, `postcss` 8.5.14 → 8.5.24, `esbuild` 0.27.3 → 0.27.7, `brace-expansion` 5.0.3 → 5.0.8, `fast-uri` 3.1.2 → 3.1.4
- Resolved the remaining advisories in the transitive tree: `js-yaml` 3.14.2 → 3.15.0 (GHSA-h67p-54hq-rp68 / GHSA-52cp-r559-cp3m — quadratic-complexity DoS via YAML merge keys, high) and `@hono/node-server` (GHSA-frvp-7c67-39w9 — `serve-static` path traversal on Windows via encoded backslash, moderate)

### Notes
- No source or API changes — lockfile-only patch release; all 1308 tests pass unchanged
- One low-severity advisory remains unfixable without a breaking upgrade: `esbuild` < 0.28.1 (GHSA-g7r4-m6w7-qqqr), a dev-only dependency of `tsx`/`vite` that affects only the esbuild dev server on Windows and is never used at runtime by this server

## [2.3.0] - 2026-07-28

### Added
- **Format aliases everywhere**: `arc42-workflow-guide` and `generate-template` now accept the `md`/`adoc` format aliases (previously only `arc42-init` did), backed by a shared `FORMAT_INPUT_VALUES` constant with handler-side normalization — the skill and README alias claims now hold for every format parameter
- **Schema-declared defaults**: MCP clients now see `mode: "replace"` (update-section) and `format: "asciidoc"` (arc42-workflow-guide) as defaults in the tool JSON schema instead of having to guess
- **MCP protocol contract test**: New integration suite (`src/__tests__/integration/mcp-protocol-contract.test.ts`, 16 tests) spawns the built server over stdio JSON-RPC and verifies the skill-documented workflows end-to-end (tools/list schema contract, "Starting Fresh" flow with `targetFolder`, ADR append flow, actionable error paths); auto-skips when `dist/` is not built

### Changed
- **LLM-optimized tool descriptions**: All 6 tool descriptions rewritten for reliable AI tool selection — when to use / when not to, workflow ordering, read-only markers, and explicit warnings for destructive operations (`arc42-init` with `force: true`, `update-section` in `replace` mode)
- **Agent-actionable error messages**: Errors now include concrete recovery steps (e.g., re-init without force points to `arc42-status` and warns that force overwrites; missing section files name both expected filenames and suggest next tools)
- **Single tool registry**: Tool registration refactored into a `TOOL_REGISTRY` in `src/tools/index.ts` used by both the MCP server registration and `handleToolCall` — adding a tool now requires exactly one new entry
- **Claude skill v2.1.0** (`.claude/skills/arc42-docs-mcp/`): pins the compatible server version (>= 2.3.0), corrects the error-response contract (`data`/`nextSteps` are success-only), and adds the force-overwrite warning

### Fixed
- Word counting no longer miscounts empty or whitespace-padded content (shared `countWords()` helper used by `update-section`, `get-section`, and `arc42-status`)
- Floating-point error in the completeness heuristic (e.g., 57 words previously reported as 56%)
- `resolveWorkspaceRoot` now uses `path.join()` instead of string concatenation
- Structure trees in README and SKILL.md showed `README.md`/`.md` section files for the default AsciiDoc format (actual output is `README.adoc`/`.adoc`)

### Documentation
- README: corrected post-init project structure tree and documented the `update-section` mode default

## [2.2.1] - 2026-03-09

### Changed
- Simplified license metadata in `package.json` to `Apache-2.0` — the CC-BY-SA-4.0 for bundled arc42 template content is documented separately in `NOTICE` and `LICENSE-ARC42`
- Added Socket.dev configuration (`socket.yml`) to suppress expected alerts for filesystem access (core functionality) and copyleft license (third-party arc42 template content only)

## [2.2.0] - 2026-03-09

### Added
- **Claude Skill for Arc42**: Pre-built Claude skill (`.claude/skills/arc42-docs-mcp/`) that teaches Claude how to effectively use the arc42 MCP server tools
  - `SKILL.md` with workflows, tool reference, and behavioral guidelines
  - Reference documents for setup and practical usage examples (8 scenarios)
  - Can be copied or symlinked into other projects for automatic arc42 documentation assistance
- **Project CLAUDE.md**: Added project-level instructions for Claude Code with build commands, code conventions, architecture overview, and key constraints
- **Dependency Review Configuration**: Added `.github/dependency-review-config.yml` with allowed license list (Apache-2.0, MIT, ISC, BSD, CC-BY-SA-4.0, CC0-1.0, 0BSD)

### Changed
- Updated license metadata in `package.json` to SPDX expression `(Apache-2.0 AND CC-BY-SA-4.0)` with explicit dual-license entries for Apache-2.0 (code) and CC-BY-SA-4.0 (arc42 template content)

### Security
- Bump `express-rate-limit` from 8.2.1 to 8.3.1 in the npm_and_yarn group
- Bump `hono` from 4.12.3 to 4.12.5 and `@hono/node-server` from 1.19.9 to 1.19.10

### Documentation
- Added "Claude Skill for Arc42" section to README with installation instructions, skill triggers, and benefits comparison table

## [2.1.1] - 2026-02-26

### Security
- Remove direct system shell access to eliminate code execution risk

### Changed
- Mark dependencies as peer in package-lock.json
- Update dependencies in package-lock.json (balanced-match, brace-expansion, minimatch) to latest versions

## [2.1.0] - 2026-02-14

### Added
- **Multiple Output Format Support**: Documentation can now be generated in both Markdown and AsciiDoc formats
  - Supported formats: `markdown` (aliases: md, mdown, mkd) and `asciidoc` (aliases: adoc, ascii, asciidoctor, asc)
  - Format parameter added to `arc42-init`, `generate-template`, and `arc42-workflow-guide` tools
  - Format configuration stored in `config.yaml` for project-level default
  - AsciiDoc is now the **default format** for new projects (richer feature set for professional documentation)
- **Native AsciiDoc Templates**: All 11 languages now have native AsciiDoc templates sourced directly from the official arc42-template repository
  - Templates preserve AsciiDoc-specific features (includes, admonitions, cross-references)
  - No quality loss from format conversion - true native templates
- **Output Format Strategy Architecture**: Pluggable format system using Strategy Pattern
  - `OutputFormatStrategy` interface for format-specific syntax generation
  - `OutputFormatRegistry` for centralized format storage with O(1) lookup
  - `OutputFormatFactory` for format creation with normalization and fallback
  - `MarkdownFormatStrategy` and `AsciiDocFormatStrategy` implementations
- **Plugin Architecture for Language Templates**: New plugin-based template system
  - `FormatTemplatePlugin` interface for format-specific template providers
  - `createLanguageStrategy()` factory for composing strategies with format plugins
  - `createFormatPlugin()` and `createFormatPluginsWithFallback()` helper functions
  - Each language now uses plugin architecture for DRY template management
- **Format Detection Utilities**: New utility functions in `src/templates/formats/index.ts`
  - `detectOutputFormatFromExtension()` - detect format from file extension
  - `detectOutputFormatFromFilename()` - detect format from filename
  - `isOutputFormatSupported()` - check if format code is supported
  - `getSupportedOutputFormatCodes()` - list all available format codes
- **Comprehensive Test Coverage**: 1,279 tests with excellent coverage
  - New test files for format module (`output-format-strategy.test.ts`, `output-format-registry.test.ts`, etc.)
  - Integration tests for format-language combinations
  - Coverage: 98.77% statements, 91.82% branches, 99.18% functions, 98.75% lines

### Changed
- **Breaking**: `LanguageStrategy` interface methods renamed for format awareness:
  - `getTemplate(section)` → `getTemplateForFormat(section, format)`
  - `getWorkflowGuide()` → `getWorkflowGuideForFormat(format)`
  - `getReadmeContent(projectName?)` → `getReadmeContentForFormat(projectName, format)`
- **Breaking**: Default output format changed from Markdown to AsciiDoc for new projects
- `arc42-init` now accepts optional `format` parameter (defaults to asciidoc)
- `generate-template` now accepts optional `format` parameter (defaults to config.yaml setting or asciidoc)
- `arc42-workflow-guide` now accepts optional `format` parameter (defaults to asciidoc)
- `arc42-status` now displays configured format alongside language information
- `update-section` now detects and maintains existing file format based on extension
- `get-section` now reads files regardless of format (supports both `.md` and `.adoc`)
- Template files restructured: each language now has separate `templates-markdown.ts` and `templates-asciidoc.ts`
- Removed unified `templates.ts` files in favor of format-specific template files

### Architecture
- Added Strategy Pattern for output format implementations (`OutputFormatStrategy` interface)
- Added Registry Pattern for format storage (`OutputFormatRegistry` class)
- Added Factory Pattern for format creation (`OutputFormatFactory` class)
- Added Plugin Pattern for language template providers (`FormatTemplatePlugin` interface)
- New `src/templates/formats/` module with complete format infrastructure
- New `src/templates/locales/language-strategy-factory.ts` for plugin-based strategy creation
- All format strategies follow S.O.L.I.D principles with LSP-compliant substitutability
- Format constants defined in `output-format-strategy.ts`: `SUPPORTED_OUTPUT_FORMAT_CODES`, `OUTPUT_FORMAT_ALIASES`, `DEFAULT_OUTPUT_FORMAT`

### Documentation
- Architecture documentation converted from Markdown to AsciiDoc format
- Added PlantUML diagrams throughout arc42 documentation (business context, building blocks, runtime views, etc.)
- Updated ADR-011 through ADR-014 documenting format-related architectural decisions
- Updated glossary with output format terminology
- Spec documents in `.spec-workflow/specs/multiple-output-formats/` documenting feature requirements and design

## [2.0.0] - 2026-02-14

### Added
- **Multi-Language Template Support**: Documentation templates now available in 11 languages
  - Supported languages: EN (English), DE (German), ES (Spanish), FR (French), IT (Italian), NL (Dutch), PT (Portuguese), RU (Russian), CZ (Czech), UKR (Ukrainian), ZH (Chinese)
  - Language parameter added to `arc42-init`, `generate-template`, and `arc42-workflow-guide` tools
  - Language configuration stored in `config.yaml` for project-level default
  - Localized section titles, descriptions, and template content
  - Localized README content when initializing workspace
  - Localized workflow guides for each language
- **Spec Driven Development (SDD) Development Support**: Added steering documents and templates for structured development workflow
  - Product, requirements, and design documentation templates
  - Tasks document template for step-by-step feature development
  - Custom templates feature with user-templates directory for overrides
  - Coding best practices focused on S.O.L.I.D & DRY principles, TDD, and design patterns
- **Documentation Quality Assurance**: Enhanced README with new sections
  - Star History chart for tracking repository growth
  - Spec Driven Development methodology details
  - Integration with [@pimzino/spec-workflow-mcp](https://github.com/Pimzino/spec-workflow-mcp) for structured workflow
  - Integration with [dacli](https://github.com/docToolchain/dacli) for reviewing and validating architecture documentation
- Added dependency `chokidar` for file system watching in development

### Changed
- **Breaking**: Renamed `arc42-template.md` to `arc42-documentation.md` for clarity (the file contains actual documentation, not a template)
- `arc42-init` now accepts optional `language` parameter (defaults to EN)
- `generate-template` now accepts optional `language` parameter (defaults to EN)
- `arc42-workflow-guide` now accepts optional `language` parameter (defaults to EN)
- `arc42-status` now displays configured language and available languages
- `get-section` now displays localized section metadata based on config.yaml language
- Switched Docker base image from `node:24-slim` to `node:24-alpine` for better resource optimization
- Improved test coverage thresholds: Statements (80%), Branches (75%), Functions (90%), Lines (80%)

### Architecture
- Added Strategy Pattern for language implementations (`LanguageStrategy` interface)
- Added Registry Pattern for language storage (`LanguageRegistry` class)
- Added Factory Pattern for language creation (`LanguageFactory` class)
- Added Facade Pattern for simplified access (`LocalizedTemplateProvider` class)
- All 11 languages follow S.O.L.I.D principles with LSP-compliant substitutability
- Parameterized tests for all language strategies ensuring interface compliance
- Verified LSP compliance and TDD patterns in language strategy implementations

## [1.0.3] - 2026-02-12

### Fixed
- Updated the build script to set execute permissions on dist/index.js

## [1.0.2] - 2026-02-11

### Changed
- Updated README installation section with examples for installing specific versions
- Updated CI workflow to publish with environment secrets

## [1.0.1] - 2026-02-11

### Fixed
- Fixed CI workflow to trigger npm publishing on version tags
- Fixed npm authentication configuration for automated releases

## [1.0.0] - 2026-02-11

### Added
- Initial release of arc42 MCP Server
- Complete arc42 workflow guide with all 12 sections
- `arc42-workflow-guide` tool for comprehensive documentation guidance
- `arc42-init` tool to initialize arc42 workspace with optional targetFolder parameter
- `arc42-status` tool to track documentation progress with arc42 template reference information
- `generate-template` tool for all 12 arc42 sections
- `update-section` tool to add/modify section content
- `get-section` tool to read section content
- Comprehensive templates for all arc42 sections:
  1. Introduction and Goals
  2. Architecture Constraints
  3. Context and Scope
  4. Solution Strategy
  5. Building Block View
  6. Runtime View
  7. Deployment View
  8. Cross-cutting Concepts
  9. Architecture Decisions
  10. Quality Requirements
  11. Risks and Technical Debt
  12. Glossary
- **arc42 Template Version Tracking**: Hybrid versioning approach for upstream arc42 template
  - Git submodule at `vendor/arc42-template` for development reference and easy upgrades
  - Metadata file `src/templates/arc42-reference.ts` tracking version for runtime (currently 9.0-EN, July 2025)
  - Generated documentation includes arc42 template version in `config.yaml`
- TypeScript implementation with full type safety
- MCP protocol support
- Markdown-based documentation format
- Progress tracking and completeness metrics
- Docker support with Dockerfile and docker-compose.yml
- Comprehensive test suite with Vitest
- Apache 2.0 license with proper arc42 attribution (CC BY-SA 4.0)

### Documentation
- Comprehensive README with examples
- Quick start guide
- Best practices for AI-assisted documentation
- Setup instructions for Claude Desktop and Cursor
- Usage examples for each tool
- MCP Inspector testing guide
- CONTRIBUTING.md with development guidelines
- NOTICE file with third-party attributions
- LICENSE-ARC42 with full CC BY-SA 4.0 license text
