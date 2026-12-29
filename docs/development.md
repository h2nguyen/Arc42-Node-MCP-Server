# Development

How to build, test, and maintain the server. [CONTRIBUTING.md](../CONTRIBUTING.md) describes how to contribute a change, and [Release flow](release-flow.md) how to publish a version. The [architecture documentation](arc42-docs/README.adoc) explains the structure of the code and the decisions behind it.

## Building from source

You need Node.js 24 or later.

```bash
git clone --recurse-submodules https://github.com/h2nguyen/Arc42-Node-MCP-Server.git
cd Arc42-Node-MCP-Server
npm install
npm run build
```

If you cloned without `--recurse-submodules`, run `npm run submodule:init`.

## Commands

| Command                       | Purpose                                                                     |
|-------------------------------|-----------------------------------------------------------------------------|
| `npm run build`               | Compile to `dist/`. This is also the type check                             |
| `npm run dev -- <project>`    | Run the server from the source code. Restart it after a change              |
| `npm start -- <project>`      | Run the built server                                                        |
| `npm test`                    | Run the tests. In a terminal, Vitest keeps running and watches for changes  |
| `npm test -- --run`           | Run the tests once                                                          |
| `npm run test:coverage -- --run` | Run the tests once with coverage                                         |
| `npm run show:arc42-version`  | Show the version of the arc42 template                                      |
| `npm run check:arc42-help`    | Fail if the generated help texts do not match the template                  |

To try the tools by hand, use the [MCP Inspector](mcp-inspector-testing.md).

## Tests

The tests use [Vitest](https://vitest.dev/) and are in `src/__tests__/`:

```
src/__tests__/
├── fixtures/test-helpers.ts     # Shared helpers, such as temporary workspaces
├── integration/                 # Contract tests against the built server over stdio
├── templates/                   # Templates, languages, formats, and help texts
├── tools/                       # One file per tool, plus data-safety.test.ts (locks, revisions, backups)
├── command-line.test.ts         # Project path and --docs-folder
├── docs-folder.test.ts          # Documentation in other folders, and links out of the project
├── workspace.test.ts            # Configuration, location, and file choice
├── workspace-failures.test.ts   # Interrupted writes and lost locks
└── types.test.ts                # Types and constants
```

Run `npm run build` first: the contract tests need `dist/` and are skipped without it.

`npm run test:coverage` fails below these thresholds:

| Statements | Branches | Functions | Lines |
|------------|----------|-----------|-------|
| 80%        | 75%      | 90%       | 80%   |

## Continuous integration

GitHub Actions runs [`ci.yml`](../.github/workflows/ci.yml) for pull requests and pushes to `main` and `develop`, and for version tags:

| Job                 | What it does                                                               |
|---------------------|----------------------------------------------------------------------------|
| Lint & Type Check   | Compiles the project. There is no separate linter                          |
| Test                | Runs the tests with coverage on Node.js 22 and 24                          |
| Docker Build        | Builds the image, after the first two jobs                                 |
| Security Audit      | Runs `npm audit`. It reports problems, but does not fail the run           |
| Quality Gate        | Succeeds when all jobs above have succeeded                                |
| Publish to npm      | Only for tags `v*`, see [Release flow](release-flow.md)                    |

## Updating the arc42 template

The official [arc42 template](https://github.com/arc42/arc42-template) is a Git submodule in `vendor/arc42-template`. The server uses two things from it:

- **Help texts**: `npm run generate:arc42-help` converts them to Markdown and writes them to `src/templates/arc42-help/`. `generate-template` returns them as guidance.
- **Version**: the server reads it from the submodule. The npm package does not contain the submodule and uses the generated `src/templates/arc42-help/version.ts`.

Our own templates in `src/templates/locales/` are not generated. If the structure or a title of arc42 changes, adapt them by hand, and add the previous titles and texts to `src/templates/previous-templates/`. The tests show every title that differs from the arc42 template, and every language or format that differs from the structure of the English AsciiDoc templates.

To update to the latest template:

```bash
npm run update:arc42
```

This updates the submodule, generates the help texts, names the languages that changed, and shows the new version. Then run the tests, review the changes with `git diff`, and commit the submodule together with the generated files:

```bash
git add vendor/arc42-template src/templates/arc42-help
```

Do not edit the files in `vendor/arc42-template/` and `src/templates/arc42-help/` by hand.

## Practical guidance

`src/templates/practical-guidance.ts` holds the practical guidance that `generate-template` returns for each section. It is written by hand and in English only ([ADR-020](arc42-docs/sections/09_architecture_decisions.adoc)). When you change it:

- Keep it short. A test limits the length per section, because an agent reads it with every template
- Write each question of the self-check so that "yes" is the good answer
- Relations go both ways: if section 3 names section 5, section 5 names section 3
- Quote the titles of the tips word for word from [docs.arc42.org](https://docs.arc42.org), and do not copy their text. No test compares them with the website, so open the page of each tip that you add

The writing tools use the relations as well: after a write they name the related sections with own content, with the reason as what to compare. `src/templates/writing-order.ts` holds the recommended order of the sections. The skill and [usage.md](usage.md) repeat it, and a test compares them.

## Comparison of sections

`arc42-check` compares names between sections (`src/section-comparison.ts`, `src/name-matching.ts`). When you change it, prefer a missed gap to a false warning, because agents ignore a check that is often wrong. Try the change on real documentation, at least on our own.

`src/templates/person-words.ts` holds words for people in each language, because people are no external systems. A new language needs an entry there and in the test `src/__tests__/section-comparison.test.ts`.

## Documentation

| What you change                         | Where to describe it                                               |
|-----------------------------------------|--------------------------------------------------------------------|
| A tool or its parameters                | [tools.md](tools.md) and the skill in `.claude/skills/arc42-docs-mcp/` |
| Options, folders, languages, or formats | [configuration.md](configuration.md)                               |
| Structure of the code, or a decision    | [Architecture documentation](arc42-docs/README.adoc)  |
| Anything that users notice              | [CHANGELOG.md](../CHANGELOG.md)                                    |

The [README](../README.md) is the entry point. Keep it short, and link to the details.

We review the architecture documentation with our own `arc42-check` tool and with [dacli](https://github.com/docToolchain/dacli), a documentation access tool by docToolchain that finds structural problems such as orphaned files.
