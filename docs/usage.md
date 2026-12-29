# Usage

You describe in your own words what you want to document. The assistant calls the [tools](tools.md), asks you for what it cannot find in the code, and writes the files.

## Typical workflow

1. **Look at the state**: `arc42-status` shows whether documentation exists, and which sections are written
2. **Create the workspace**: `arc42-init` creates it, once per project. Agree on [language](configuration.md#languages) and [format](configuration.md#formats) first, because all tools follow this choice
3. **Get structure and guidance**: `generate-template` returns the structure of a section, the official arc42 guidance, and [practical guidance](tools.md#generate-template): where to look for the facts, and questions for a self-check
4. **Write**: `update-section` saves a section, `edit-section` changes parts of it, and `add-decision` records an ADR
5. **Review**: `arc42-check` finds gaps and contradictions, and returns questions that the assistant answers with the code

You do not have to write the 12 sections in order. These come first, because the others build on them:

1. Section 1, Introduction and Goals
2. Section 3, Context and Scope
3. Section 4, Solution Strategy
4. Section 5, Building Block View
5. Section 9, Architecture Decisions

Then follow sections 2, 6, 7, 8, 10, 11, and 12. After each write, the server tells the assistant which section is next and why, and which other sections have to match the new text. If you only need some of the sections, say so.

## Examples

### Start a new documentation

```
You: "Help me create architecture documentation for my e-commerce platform"

AI runs: arc42-status
AI asks: "In which language and format do you want the documentation?"
AI runs: arc42-init { projectName: "E-Commerce Platform" }
AI runs: generate-template { section: "01_introduction_and_goals" }
AI asks: "Let's start with section 1. What are your top 3 quality goals?"
```

### Document one section

```
You: "Document the deployment architecture. We use AWS with ECS"

AI runs: generate-template { section: "07_deployment_view" }
AI reads your infrastructure code, and asks for what is missing
AI runs: update-section { section: "07_deployment_view", content: "..." }
```

### Record an architecture decision

```
You: "Document why we chose PostgreSQL over MongoDB"

AI asks for the reasons it cannot find in the code
AI runs: add-decision {
  title: "Use PostgreSQL for order data",
  context: "...",
  decision: "...",
  positiveConsequences: ["..."],
  negativeConsequences: ["..."],
  alternatives: [{ name: "MongoDB", reason: "..." }],
  status: "accepted"
}
AI: "Recorded as ADR-004."
```

### Review existing documentation

```
You: "Is our architecture documentation still up to date?"

AI runs: arc42-status
AI runs: arc42-check
AI reads the sections with get-section, and answers the questions of the check with the code
AI runs: edit-section { section: "04_solution_strategy", edits: [...] }
```

The [Claude skill](claude-skill.md) contains [more examples](../.claude/skills/arc42-docs-mcp/references/examples.md), also for agents other than Claude.

## Best practices

### For you

- **Start with section 1**: the quality goals decide what is important in all other sections
- **Work in small steps**: a few good sections are worth more than 12 superficial ones
- **Say why**: the code shows what was built. The reasons are only in your head
- **Check what the assistant writes**: the tools check the structure, not whether a statement is true
- **Use version control**: commit the documentation folder together with the code

### For AI assistants

- **Start with the state**: `arc42-status` shows whether a workspace exists and what is missing
- **Read the guidance**: run `generate-template` before you write a section for the first time. It names places in the code to look at, and what to ask the user
- **Check yourself**: answer the questions in `selfCheck` before you save a section
- **Ask instead of assuming**: leave no invented values and no `[placeholders]`
- **Compare**: after a write, `nextSteps` names the sections that have to match. Read them, and correct what no longer fits
- **Pass the revision**: give `update-section` the `expectedRevision` from `get-section`, so that changes by others are not lost
- **Use diagrams**: write Mermaid or PlantUML diagrams into the content
