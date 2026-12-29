# Testing with the MCP Inspector

The [MCP Inspector](https://github.com/modelcontextprotocol/inspector) calls the tools of an MCP server directly, without an AI assistant in between. Use it to try a change to this server, or to see exactly what a tool returns.

This guide is for Inspector 2. It has a web interface and a command line.

## Prerequisites

- Node.js 24.22.1 or a later 24.x version, or 26.12.1 or later. The Inspector needs a newer Node.js than our server
- A built server and a folder for the test:

```bash
git clone --recurse-submodules https://github.com/h2nguyen/Arc42-Node-MCP-Server.git
cd Arc42-Node-MCP-Server
npm install
npm run build
mkdir -p test-project
```

The commands below use `./test-project` as the project to document. Git ignores this folder.

## Web interface

```bash
npx @modelcontextprotocol/inspector node dist/index.js ./test-project
```

The Inspector opens **http://localhost:6274** in your browser. Connect to the server in the list, and open the **Tools** tab. It shows the nine tools. Choose one, enter the parameters, and run it.

To see what a client such as Cline would get, you can also inspect the published package instead of your build:

```bash
npx @modelcontextprotocol/inspector npx -y @h2nguyen/arc42-node-mcp-server ./test-project
```

## Command line

With `--cli`, the Inspector makes one call and prints the result. This is useful in scripts.

List the tools:

```bash
npx @modelcontextprotocol/inspector --cli node dist/index.js ./test-project --method tools/list
```

Call a tool:

```bash
npx @modelcontextprotocol/inspector --cli node dist/index.js ./test-project --method tools/call --tool-name arc42-init --tool-arg projectName="Test Project"
```

```bash
npx @modelcontextprotocol/inspector --cli node dist/index.js ./test-project --method tools/call --tool-name arc42-status
```

The exit code is not 0 if the call fails.

## Test sequence

These calls cover all nine tools. Run them in this order in an empty test folder. The examples use AsciiDoc, the default format.

### 1. arc42-workflow-guide

No parameters. Expect a guide to the 12 sections, their `writingOrder`, and `initialized: false`.

### 2. arc42-init

```json
{ "projectName": "Test Project" }
```

Expect the folder `test-project/arc42-docs/` with 12 files in `sections/`. A second call fails, because the workspace exists.

### 3. arc42-status

No parameters. Expect all 12 sections with the state `empty`, and section 1 with a reason in `nextSteps`.

### 4. generate-template

```json
{ "section": "01_introduction_and_goals" }
```

Expect a template in AsciiDoc, the arc42 guidance, and `practicalGuidance` with four lists. The tool accepts all [12 section names](configuration.md#files-in-the-workspace).

### 5. update-section

```json
{
  "section": "01_introduction_and_goals",
  "content": "= Introduction and Goals\n\n== Requirements Overview\n\nThis is my project overview."
}
```

Expect the state `in-progress`, and two entries in `missingParts`: arc42 also expects quality goals and stakeholders in this section. `nextSteps` asks for them, and names section 3 as the next one.

### 6. get-section

```json
{ "section": "01_introduction_and_goals" }
```

Expect the content you just wrote, and a `revision`.

### 7. edit-section

```json
{
  "section": "01_introduction_and_goals",
  "edits": [{ "oldText": "This is my project overview.", "newText": "The shop sells books." }]
}
```

Expect that only this sentence changes. A second call fails, because the text no longer exists.

### 8. add-decision

```json
{
  "title": "Use PostgreSQL",
  "context": "Orders need transactions.",
  "decision": "We store orders in PostgreSQL.",
  "positiveConsequences": ["ACID transactions"]
}
```

Expect `ADR-001`. A second call returns `ADR-002`.

### 9. arc42-check

No parameters. Expect warnings for the sections that are still empty, and for the missing parts of section 1. If section 1 has a table with quality goals, the warnings for sections 4 and 10 name them. `questions` only appear once the sections they compare have content.

## If something does not work

- **The browser cannot connect to the server**: check that `dist/index.js` exists, and that `node dist/index.js ./test-project` starts in a terminal
- **You see an older interface with a proxy on port 6277**: this is Inspector 1, which gets no more updates from January 2027. Use `npx @modelcontextprotocol/inspector@latest`
- **You want to run the Inspector in Docker**: our Compose file has a [service for it](docker.md#docker-compose)

For problems with the server itself, see [Troubleshooting](troubleshooting.md). The automated tests are described in [Development](development.md#tests).
