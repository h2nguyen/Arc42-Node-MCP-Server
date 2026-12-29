# Configuration

- [Command line](#command-line)
- [Which project the server works on](#which-project-the-server-works-on)
- [Documentation folder](#documentation-folder)
- [Languages](#languages)
- [Formats](#formats)
- [Files in the workspace](#files-in-the-workspace)
- [config.yaml](#configyaml)

## Command line

```
arc42-mcp [project] [--docs-folder <folder>]
```

| Argument        | Meaning                                                        | Default                       |
|-----------------|----------------------------------------------------------------|-------------------------------|
| `project`       | The project to document                                        | The current working directory |
| `--docs-folder` | Preferred [documentation folder](#documentation-folder) inside the project | `arc42-docs`      |

The server does not start with an unknown option, or if `--docs-folder` leads out of the project.

## Which project the server works on

The server uses the first of these that is set:

1. The `targetFolder` parameter of the tool call
2. The project path from the command line
3. The current working directory of the server

| Use case                       | Recommendation                                            |
|--------------------------------|-----------------------------------------------------------|
| One project                    | Name the project path in the configuration of the client  |
| Client with a workspace variable, such as Cursor | Use `${workspaceFolder}` as the project path |
| Several projects               | Let the agent pass `targetFolder`                         |

### One server for several projects

Every tool accepts `targetFolder`, an absolute path. It names the project, or its documentation folder:

```typescript
arc42-status {
  targetFolder: "/Users/me/another-project"
}
```

For `arc42-init`, always name the project, and choose the folder in it with `docsFolder`.

## Documentation folder

By default, the documentation is in `arc42-docs/`. The tools also find it by themselves in these folders of the project:

`arc42-docs`, `arc42`, `docs/arc42`, `docs/arc42-docs`, `docs/architecture`, `architecture`

They also find it in the project folder itself, for example in a repository that only holds the documentation.

A folder counts if it has at least one section file, such as `sections/01_introduction_and_goals.adoc` or `.md`. For `arc42-docs`, `config.yaml` or `sections/` is enough. `arc42-docs` comes first. If it has no documentation and several of the others do, the tools ask which one to use instead of guessing.

| You want to                                            | Do this                                                                                   |
|--------------------------------------------------------|-------------------------------------------------------------------------------------------|
| Create the documentation in one of these folders       | Pass it to `arc42-init`, for example `docsFolder: "docs/architecture"`                     |
| Use any other folder of the project                    | Start the server with `--docs-folder`                                                     |
| Use existing documentation anywhere                    | Pass its folder as `targetFolder`, or start the server with it as the project path. Links in it must then stay inside this folder |

`--docs-folder` takes the place of `arc42-docs` as the first folder, and also applies to a `targetFolder`. Every client that works on the project needs the same option:

```json
"args": ["-y", "@h2nguyen/arc42-node-mcp-server", "/path/to/your/project", "--docs-folder", "documentation/software"]
```

A project has one workspace. If the tools find one, `arc42-init` does not create a second one. To change the folder, move it.

[ADR-018](arc42-docs/sections/09_architecture_decisions.adoc) explains the reasons for these rules.

## Languages

| Code  | Language   | Native name |
|-------|------------|-------------|
| `EN`  | English    | English     |
| `DE`  | German     | Deutsch     |
| `ES`  | Spanish    | Español     |
| `FR`  | French     | Français    |
| `IT`  | Italian    | Italiano    |
| `NL`  | Dutch      | Nederlands  |
| `PT`  | Portuguese | Português   |
| `RU`  | Russian    | Русский     |
| `CZ`  | Czech      | Čeština     |
| `UKR` | Ukrainian  | Українська  |
| `ZH`  | Chinese    | 中文        |
| `VI`  | Vietnamese | Tiếng Việt  |

Choose the language when you create the workspace:

```typescript
arc42-init {
  projectName: "Mein Projekt",
  language: "DE"
}
```

The templates, the arc42 guidance, the section titles, and the headings of ADRs follow this choice. To look at another language, pass `language` to `generate-template` or `arc42-workflow-guide`.

Tool calls accept exactly the codes in the table, in upper case. In `config.yaml`, upper and lower case do not matter.

## Formats

| Code       | Format             | File extension | Short form |
|------------|--------------------|----------------|------------|
| `asciidoc` | AsciiDoc (default) | `.adoc`        | `adoc`     |
| `markdown` | Markdown           | `.md`          | `md`       |

AsciiDoc is the default because the arc42 template itself is written in it, and because it has includes, admonitions, and cross-references. With AsciiDoc, `arc42-documentation.adoc` includes all sections, so one Asciidoctor run renders the whole document. Markdown has no includes; there, `arc42-documentation.md` links to the sections.

```typescript
arc42-init {
  projectName: "My Project",
  format: "markdown"
}
```

Tool calls accept the codes and the short forms, in lower case. `config.yaml` also accepts `mdown`, `mkd`, `ascii`, `asc`, and `asciidoctor`, in upper or lower case.

A section that exists keeps its format. If you change `format` in `config.yaml` later, only new section files use the new format.

## Files in the workspace

```
your-project/
└── arc42-docs/
    ├── README.adoc                  # Overview of the folder
    ├── arc42-documentation.adoc     # Main document, includes all sections
    ├── config.yaml                  # Project name, language, format, template version
    ├── images/                      # Diagrams and images
    ├── .backup/                     # Previous versions, only after something was replaced
    └── sections/
        ├── 01_introduction_and_goals.adoc
        ├── 02_architecture_constraints.adoc
        ├── 03_context_and_scope.adoc
        ├── 04_solution_strategy.adoc
        ├── 05_building_block_view.adoc
        ├── 06_runtime_view.adoc
        ├── 07_deployment_view.adoc
        ├── 08_concepts.adoc
        ├── 09_architecture_decisions.adoc
        ├── 10_quality_requirements.adoc
        ├── 11_technical_risks.adoc
        └── 12_glossary.adoc
```

README, main document, and section titles are in the language of the workspace. Commit the folder to Git. `.backup/` ignores itself.

## config.yaml

`arc42-init` writes this file, and the tools read it on every call:

```yaml
projectName: My Project
version: 1.0.0
created: 2026-12-23T12:00:00.000Z
format: asciidoc
language: EN

# Version of the arc42 template this documentation is based on.
arc42_template_version: 9.1.3-EN
arc42_template_date: November 2026
arc42_template_language: EN
arc42_template_source: https://github.com/arc42/arc42-template
arc42_template_commit: b0620339647143e1f15a689a97e36ab7fd886b74
```

The tools use `projectName`, `language`, and `format`. The other entries are for people. If you edit the file, put quotes around a project name that contains `:` or `#`.

If the file is missing or has errors, the tools keep working as well as they can: they take the format from the existing section files and English as the language. `arc42-status` and `arc42-check` report the problem.
