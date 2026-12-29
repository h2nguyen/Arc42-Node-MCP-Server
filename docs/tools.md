# Tool Reference

You do not call these tools yourself. You ask your AI assistant, and it chooses the tool. This page shows what each tool does and which parameters it has. For typical dialogs, see [Usage](usage.md).

| Tool                                            | Purpose                                                  | Changes files |
|-------------------------------------------------|----------------------------------------------------------|---------------|
| [`arc42-workflow-guide`](#arc42-workflow-guide) | Explain the 12 sections, their order, and best practices | No            |
| [`arc42-init`](#arc42-init)                     | Create the documentation workspace                       | Yes           |
| [`arc42-status`](#arc42-status)                 | Show language, format, and the state of each section     | No            |
| [`generate-template`](#generate-template)       | Get the structure of a section, and how to write it      | No            |
| [`get-section`](#get-section)                   | Read a section                                           | No            |
| [`update-section`](#update-section)             | Write a whole section, or add to its end                 | Yes           |
| [`edit-section`](#edit-section)                 | Replace exact text in a section                          | Yes           |
| [`add-decision`](#add-decision)                 | Add an architecture decision record (ADR)                | Yes           |
| [`arc42-check`](#arc42-check)                   | Find gaps and contradictions                             | No            |

All tools accept an optional `targetFolder`, the absolute path of [another project](configuration.md#one-server-for-several-projects). A `?` marks an optional parameter. The tools reject unknown parameters, so a misspelled one is not ignored.

## arc42-workflow-guide

```typescript
arc42-workflow-guide {
  language?: "EN" | "DE" | "ES" | ...,  // Default: language of the workspace, otherwise EN
  format?: "asciidoc" | "markdown"      // Default: format of the workspace, otherwise asciidoc
}
```

Returns the guide in the chosen language, and in `writingOrder` the recommended order of the sections with a reason for each. The reasons are always in English, because they are written for the assistant.

## arc42-init

```typescript
arc42-init {
  projectName: "Your Project Name",
  language?: "EN",       // Default: EN
  format?: "asciidoc",   // Default: asciidoc
  docsFolder?: "arc42-docs" | "arc42" | "docs/arc42" | "docs/arc42-docs" | "docs/architecture" | "architecture",
  force?: false          // Start over; the previous files move to .backup/ in the documentation folder
}
```

Creates 12 section files, `config.yaml`, a README, and a main document. See [Files in the workspace](configuration.md#files-in-the-workspace).

If the folder has a README or an `arc42-documentation` file that is not from `arc42-init` or was changed much since, the tool leaves it as it is, also with `force`, and names it in `warnings`.

## arc42-status

```typescript
arc42-status {
  detail?: "concise" | "full"  // "full" adds titles, paths, revisions, and open points
}
```

| State         | Meaning                                                |
|---------------|--------------------------------------------------------|
| `missing`     | The file does not exist                                |
| `empty`       | Only a heading, as created by `arc42-init`             |
| `template`    | Template text without own content                      |
| `in-progress` | Open placeholders, or parts that arc42 expects missing |
| `written`     | Own content without open points                        |

The state describes the structure. It does not say whether the content is correct.

`nextSteps` names the first section in the [recommended order](usage.md#typical-workflow) that is not `written`, and why it comes next.

## generate-template

```typescript
generate-template {
  section: "01_introduction_and_goals" | "02_architecture_constraints" | ...,
  include?: "all" | "template" | "guidance",  // Default: all
  language?: "EN" | "DE" | "ES" | ...,        // Default: language of the workspace, otherwise EN
  format?: "asciidoc" | "markdown"            // Default: format of the workspace, otherwise asciidoc
}
```

The response has three parts:

| Field               | Content                                                                                     | Language           |
|---------------------|---------------------------------------------------------------------------------------------|--------------------|
| `template`          | The structure to fill in                                                                    | The chosen one     |
| `guidance`          | The official arc42 help text: what belongs into the section, why, and in which form         | The chosen one     |
| `practicalGuidance` | How to get there, see below                                                                 | Always English     |

`include: "template"` returns only the template, `include: "guidance"` only the other two. Use `"template"` if you know the section already, because the guidance is longer than the template.

`practicalGuidance` is written for the assistant:

- `whereToLook`: places in a code base that usually hold the facts, and at last what to ask the user, because the code does not show it
- `selfCheck`: questions to answer before you save the section. "Yes" is the good answer
- `relatedSections`: sections that have to match this one, with the reason
- `tips`: selected tips from [docs.arc42.org](https://docs.arc42.org) with title and link. They are licensed under CC BY-SA 4.0

## get-section

```typescript
get-section {
  section: "01_introduction_and_goals"
}
```

Returns the content with its `revision`, path, word count, and modification date.

## update-section

```typescript
update-section {
  section: "01_introduction_and_goals",
  content: "= Introduction and Goals\n\n...",  // In the format of the workspace
  mode?: "replace" | "append",                 // Default: replace
  expectedRevision?: "3f2a…"                   // From get-section
}
```

With `expectedRevision`, the tool refuses to write if the section changed since it was read. Without it, the tool keeps a [backup](#how-the-tools-protect-your-content) when it replaces written content.

## edit-section

```typescript
edit-section {
  section: "04_solution_strategy",
  edits: [{ oldText: "We use Redis.", newText: "We use Valkey." }],
  expectedRevision?: "3f2a…"  // From get-section
}
```

Each `oldText` must occur exactly once. Either all edits are applied or none. With `expectedRevision`, the tool refuses to write if anything in the section changed since it was read.

## add-decision

```typescript
add-decision {
  title: "Use PostgreSQL for order data",
  context: "...",
  decision: "...",
  positiveConsequences?: ["..."],  // At least one consequence is required,
  negativeConsequences?: ["..."],  // positive or negative
  alternatives?: [{ name: "MongoDB", reason: "..." }],
  status?: "proposed" | "accepted" | "deprecated" | "superseded"  // Default: proposed
}
```

Adds the decision to section 9. The server assigns the next number and writes the headings in the language and format of the workspace.

## arc42-check

```typescript
arc42-check {
  sections?: ["10_quality_requirements"]  // Default: all sections
}
```

It reports:

- Missing and empty sections, and parts that arc42 expects
- Open placeholders, and example values left from a template
- Quality goals from section 1 that section 4 or section 10 does not mention
- External partners from the context table in section 3 that section 5 does not mention
- Incomplete or duplicate ADRs
- Broken links and images
- Markup of the wrong format, and files that are not encoded in UTF-8
- Sections that exist in both formats

The comparisons look for names, in the language of the workspace. One matching word is enough, so a finding usually shows a real gap, but not every gap is found. `comparedWith` names the section that a name comes from. People, such as users or stakeholders, do not count as external partners. A section that includes other files is not compared, and section 5 also not if a diagram is in a file of its own. If a section is still empty, its finding names what it should cover.

The check cannot tell whether the statements are true. Therefore it returns `questions` as well, for example:

```json
{
  "sections": ["03_context_and_scope", "05_building_block_view"],
  "question": "Does the building block that section 5 connects to each external partner (Stripe, SAP) contain the code for it?"
}
```

They only ask about sections with own content, and "yes" is the good answer. The assistant answers them with the code, and asks you where the code is not enough.

## Responses

Every tool returns the same structure, as structured content and as JSON text:

| Field       | Content                                                                 |
|-------------|-------------------------------------------------------------------------|
| `success`   | Whether the call succeeded                                              |
| `message`   | What happened. After an error: what to do about it                      |
| `data`      | The result, only after success                                          |
| `nextSteps` | Suggestions for the agent, only after success                           |

After a write, `update-section`, `edit-section`, and `add-decision` return in `nextSteps`:

1. What is still open in the section
2. Related sections with own content (`written` or `in-progress`) that have to match it, and what to compare there
3. The next unfinished section in the recommended order, and why it follows. If the documentation is complete, also without that section, the suggestion is a review with `arc42-check`

These are suggestions. The server does not compare the statements itself.

If a parameter is missing, unknown, or has a value that is not allowed, the call does not reach the tool. The response is then an error text that names the parameter and the allowed values.

## How the tools protect your content

- **Parallel changes**: a write locks the section, also for other clients that work on the same project, and replaces the file in one step.
- **Changes by others**: `expectedRevision` prevents that an agent overwrites what somebody changed after the agent read the section.
- **Backups**: without `expectedRevision`, `update-section` copies written content to `.backup/sections/` before it replaces it. `arc42-init` with `force` copies all previous files to `.backup/`. The server never deletes backups, and the folder ignores itself in Git.
- **Unusual files**: the tools do not write to files that are read-only or not encoded in UTF-8.
- **Links**: the tools refuse to work if the documentation folder, or something they use in it, is a link that leads out of the project. A cloned project may contain links that somebody else placed there. For documentation in another place, pass its folder as `targetFolder`.
