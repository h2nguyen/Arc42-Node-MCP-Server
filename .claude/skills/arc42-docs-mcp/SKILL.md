---
name: arc42-docs
description: Use this skill when the user asks to "create architecture documentation", "document the architecture", "arc42", "initialize arc42", "update architecture docs", discusses architecture documentation, or wants to document system design decisions, quality requirements, deployment views, building blocks, or any of the 12 arc42 sections. Also use when the user mentions ADRs (Architecture Decision Records) in the context of arc42.
version: 3.6.0
---

# Arc42 Architecture Documentation Skill

Guide for using the `arc42-mcp-server` MCP server to create and maintain architecture documentation following the proven [arc42 template](https://arc42.org/). The server provides 9 tools, supports 12 languages and 2 output formats (AsciiDoc, Markdown).

## Prerequisites

The `arc42-mcp-server` MCP server must be configured and running. See [setup instructions](references/setup.md) for installation and configuration.

**Compatibility:** This skill requires server version 3.0.0 or later, which has 9 tools. If `edit-section`, `add-decision`, and `arc42-check` are missing, the server is older: use `update-section` with `mode: "append"` for ADRs, and pass `language` and `format` to `generate-template` explicitly. If `arc42-init` has no `docsFolder` parameter, the server is older than 3.1.0: it only knows `arc42-docs`, and `targetFolder` must be the folder that contains `arc42-docs`. If the documentation is elsewhere, ask the user to update the server instead of calling `arc42-init`. If `generate-template` returns no `practicalGuidance`, the server is older than 3.3.0: use the content quality rules below instead. If the next steps after a write do not name a section, the server is older than 3.5.0: follow the order below, and compare with the related sections yourself. Such a server also rejects `expectedRevision` in `edit-section`. If `arc42-check` returns no `questions` although section 3 or 5 is written, the server is older than 3.6.0: compare the sections with each other and with the code yourself.

---

## Workflow

1. **Look at the state** → `arc42-status`. It shows whether a workspace exists, its language and format, and which sections are written
2. **No workspace yet** → agree on language and format with the user, then `arc42-init`
3. **Get structure and guidance** → `generate-template` for the section you want to write
4. **Collect facts** from the places in `practicalGuidance.whereToLook`, and ask the user for what the code does not show, above all the reasons
5. **Check yourself** → answer the questions in `practicalGuidance.selfCheck`. A "no" is a gap: close it, or tell the user about it
6. **Write** → `update-section` for a whole section, `edit-section` for changes, `add-decision` for ADRs
7. **Compare and continue** → the `nextSteps` of the response name the sections that have to match, and the next unfinished section. Read the first ones and correct what does not fit. If the user asked for one section only, do not start the next one
8. **Review** → `arc42-check`. Fix the findings, then answer its `questions` with the code. A "no" is an error in the documentation, or a gap in the code that the user should know about

`arc42-workflow-guide` explains the 12 sections, and returns the order with reasons in `writingOrder`. Call it once if you are not familiar with arc42.

---

## Tool Reference

All tools accept `targetFolder`: the absolute path of the project, or of its documentation folder. It is only needed for projects other than the server default, and for documentation in an unusual folder. Unknown parameters are rejected.

| Tool | Parameters | Use it to |
|------|------------|-----------|
| `arc42-status` | `detail?`: `concise` (default), `full` | See language, format, and the state of each section. `full` adds titles, revisions, and open points |
| `arc42-init` | `projectName`, `language?`, `format?`, `docsFolder?`, `force?` | Create the workspace, once per project |
| `arc42-workflow-guide` | `language?`, `format?` | Read the overview of sections, order, and best practices |
| `generate-template` | `section`, `include?`: `all` (default), `template`, `guidance`; `language?`, `format?` | Get the structure of a section, the official arc42 guidance, and practical guidance |
| `get-section` | `section` | Read a section and its `revision` |
| `update-section` | `section`, `content`, `mode?`: `replace` (default), `append`; `expectedRevision?` | Write a whole section, or add to its end |
| `edit-section` | `section`, `edits`: `[{ oldText, newText }]`, `expectedRevision?` | Replace exact text. Each `oldText` must occur exactly once, so the revision is only needed if the rest of the section must not have changed either |
| `add-decision` | `title`, `context`, `decision`, `positiveConsequences?`, `negativeConsequences?`, `alternatives?`, `status?` | Add an ADR. The server assigns the number and writes localized headings |
| `arc42-check` | `sections?` | Find gaps and contradictions, and get questions to compare the documentation with the code |

Language and format come from the workspace. Pass `language` or `format` to `generate-template` only to look at another variant.

**Practical guidance:** `generate-template` returns `practicalGuidance` with `include: "all"` or `"guidance"`. It is always in English, also if the documentation is not.

| Field | How to use it |
|-------|---------------|
| `whereToLook` | Search these places in the code base. They are typical, not complete, and some do not exist in every project. The last entry names what to ask the user |
| `selfCheck` | Answer each question with the code and your text before you save. "Yes" is the good answer. Do not copy the questions into the documentation |
| `relatedSections` | If one of them has content already, read it with `get-section` and compare names and statements |
| `tips` | Titles of arc42 tips. Open the link only if you need the details |

Use `include: "template"` when you only need the structure again.

**States of a section:** `missing`, `empty` (only a heading), `template` (template text without own content), `in-progress` (open placeholders or missing parts), `written`. The state describes the structure, not whether the content is correct.

**Overwriting:** `arc42-init` with `force: true` starts over with empty sections. The previous files move to `.backup/` in the documentation folder. Only use it when the user explicitly asks for it.

**Documentation folder:** The tools find the documentation in `arc42-docs`, `arc42`, `docs/arc42`, `docs/arc42-docs`, `docs/architecture`, and `architecture`. To create it in one of these folders, pass `docsFolder` to `arc42-init` (server version 3.1.0 or later; older ones only know `arc42-docs`). Do not pass the new folder as `targetFolder`: that would create `arc42-docs` inside it. If a tool reports several folders, ask the user which one to use.

---

## The 12 Arc42 Sections

| #  | Section ID                    | Name                     | Key Content                                                       |
|----|-------------------------------|--------------------------|-------------------------------------------------------------------|
| 1  | `01_introduction_and_goals`   | Introduction and Goals   | Requirements overview, quality goals, stakeholders                |
| 2  | `02_architecture_constraints` | Architecture Constraints | Technical, organizational, and political constraints              |
| 3  | `03_context_and_scope`        | Context and Scope        | Business context, technical context, external interfaces          |
| 4  | `04_solution_strategy`        | Solution Strategy        | Technology decisions, top-level decomposition, quality approaches |
| 5  | `05_building_block_view`      | Building Block View      | Static decomposition (Level 1, 2, 3) of the system                |
| 6  | `06_runtime_view`             | Runtime View             | Key scenarios, sequence diagrams, process flows                   |
| 7  | `07_deployment_view`          | Deployment View          | Infrastructure, deployment diagrams, node mapping                 |
| 8  | `08_concepts`                 | Cross-cutting Concepts   | Security, persistence, logging, error handling patterns           |
| 9  | `09_architecture_decisions`   | Architecture Decisions   | ADRs with context, decision, status, and consequences             |
| 10 | `10_quality_requirements`     | Quality Requirements     | Quality requirements, quality scenarios                           |
| 11 | `11_technical_risks`          | Risks and Technical Debt | Known risks, technical debt items                                 |
| 12 | `12_glossary`                 | Glossary                 | Domain terms and definitions                                      |

---

## Recommended Documentation Order

Start with the most impactful sections. You do NOT need to document all 12 sections sequentially.

| Priority | Section                                          | Why                                                                   |
|----------|--------------------------------------------------|-----------------------------------------------------------------------|
| 1st      | **Section 1** — Introduction and Goals           | Always start here: establishes scope, quality goals, and stakeholders |
| 2nd      | **Section 3** — Context and Scope                | Define system boundaries and external interfaces early                |
| 3rd      | **Section 4** — Solution Strategy                | Capture key technology and design decisions                           |
| 4th      | **Section 5** — Building Block View              | Document the system's static structure                                |
| 5th      | **Section 9** — Architecture Decisions           | Record important ADRs while decisions are fresh                       |
| Then     | **Section 2** — Constraints                      | Document technical/organizational constraints                         |
| Then     | **Sections 6–8** — Runtime, Deployment, Concepts | Fill in dynamic behavior, infrastructure, cross-cutting concerns      |
| Last     | **Sections 10–12** — Quality, Risks, Glossary    | Complete the documentation                                            |

---

## Behavioral Guidelines

### Before Writing Any Section

1. **Read the guidance** with `generate-template`, and look at the places it names
2. **Ask clarifying questions**: never assume project details. Ask about context, technologies, and reasons
3. **Read existing content** with `get-section` and keep the `revision`
4. **Write in the language and format of the workspace**
5. **Leave no template text behind**: replace every placeholder and example value, and delete parts that do not apply

### Changing Existing Sections

- Prefer `edit-section`: it changes only what you name and leaves the rest as it is
- When you replace a whole section, pass the `revision` as `expectedRevision`. If the server refuses, someone else changed the section: read it again, merge, and retry

### Content Quality

- **Document WHY, not just WHAT** — focus on rationale and trade-offs behind decisions
- **Include diagrams** — use Mermaid or PlantUML syntax for context diagrams, building block views, deployment views, and sequence diagrams
- **Be specific** — use concrete technology names, version numbers, and measurable quality attributes
- **Keep sections focused** — each section has a distinct purpose; avoid duplicating information across sections
- **Use proper formatting** — match the output format (AsciiDoc uses `=` headings, admonitions with `NOTE:`, `TIP:`; Markdown uses `#` headings)

### ADR Best Practices (Section 9)

- **Use `add-decision`** for new ADRs. Do not number them yourself
- **State the reasons**: context, alternatives with the reason against them, and also the negative consequences
- **Use `status: "proposed"`** (default) until the user confirms the decision
- **Do not rewrite an accepted ADR** when the decision changes: add a new one and set the old one to superseded with `edit-section`

### Using Tool Responses

Every tool response includes:

- `success` — boolean indicating whether the operation succeeded
- `message` — human-readable summary of what happened; on failure it explains how to recover (e.g., "Run arc42-init first")

Successful responses additionally include:

- `data` — structured response data (varies by tool)
- `nextSteps` — suggested follow-up actions. After a write: open points, sections to compare with, and the next unfinished section

On failure, follow the recovery guidance in `message` instead of retrying the same call.

If a parameter is missing, unknown, or has a value that is not allowed, the response is only an error text ("Input validation error: ...") that names the parameter and the allowed values. Language codes are in upper case, formats in lower case.

---

## Multi-Language Support

12 languages are supported (Vietnamese needs server version 3.4.0 or later). Set the language during `arc42-init`; it is stored in `config.yaml`, and all tools follow it.

| Code | Language | Code  | Language   |
|------|----------|-------|------------|
| `EN` | English  | `PT`  | Portuguese |
| `DE` | German   | `RU`  | Russian    |
| `ES` | Spanish  | `CZ`  | Czech      |
| `FR` | French   | `UKR` | Ukrainian  |
| `IT` | Italian  | `ZH`  | Chinese    |
| `NL` | Dutch    | `VI`  | Vietnamese |

## Multi-Format Support

| Format                 | Aliases            | Extension | Best For                                                                             |
|------------------------|--------------------|-----------|--------------------------------------------------------------------------------------|
| **AsciiDoc** (default) | `asciidoc`, `adoc` | `.adoc`   | Professional docs — supports includes, admonitions, cross-references, TOC generation |
| **Markdown**           | `markdown`, `md`   | `.md`     | Simplicity — widely supported, GitHub/GitLab rendering                               |

Set the format during `arc42-init`. All tools follow the format of the workspace. Format aliases (`md`/`adoc`) are accepted anywhere a format parameter is used.

---

## Examples

See [references/examples.md](references/examples.md) for detailed usage examples covering:

- Starting a new project from scratch
- Documenting a specific section (e.g., deployment view)
- Adding Architecture Decision Records (ADRs)
- Documenting cross-cutting concepts
- Multi-language documentation
- Reviewing and improving existing documentation
- Re-initializing an existing workspace
