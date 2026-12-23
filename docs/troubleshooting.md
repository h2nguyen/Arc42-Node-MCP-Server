# Troubleshooting

- [The server does not start](#the-server-does-not-start)
- [Tools are missing](#tools-are-missing)
- [Messages of the tools](#messages-of-the-tools)
- [Docker](#docker)
- [Get help](#get-help)

## The server does not start

Start the server in a terminal to see the reason:

```bash
npx -y @h2nguyen/arc42-node-mcp-server /path/to/your/project
```

It should print `Starting arc42 MCP Server for /path/to/your/project` and then wait for a client. Stop it with <kbd>Ctrl</kbd>+<kbd>C</kbd>.

| Symptom                                              | Cause and solution                                                                 |
|------------------------------------------------------|------------------------------------------------------------------------------------|
| It works in the terminal, but the client reports `MCP error -32001: Request timed out` or does not find the command | The client does not know your Node.js from NVM. Use full paths, see [Node.js from NVM](setup.md#nodejs-from-nvm) |
| `SyntaxError: Cannot use import statement outside a module` | The client uses a very old Node.js version. The server needs version 24 or later, see [Node.js from NVM](setup.md#nodejs-from-nvm) |
| `Failed to start server: Unknown option …`           | Remove the option from the configuration of the client. The only option is `--docs-folder` |
| `--docs-folder must be a folder inside the project`  | Name a folder relative to the project, such as `documentation/software`. For documentation outside the project, start the server with its folder as the project path |

## Tools are missing

The server has nine tools since version 3.0. If your client shows six, it runs an older version. Name the version in the configuration of the client:

```json
"args": ["-y", "@h2nguyen/arc42-node-mcp-server@latest", "/path/to/your/project"]
```

Or update the global installation, and restart the client:

```bash
npm install -g @h2nguyen/arc42-node-mcp-server@latest
```

Version 3.0 has breaking changes. Read its [release notes](../release_notes/RELEASE_v3.0.0.md) if you come from 2.x.

## Messages of the tools

| Message                                              | What to do                                                                        |
|------------------------------------------------------|-----------------------------------------------------------------------------------|
| `arc42 workspace not initialized`                    | Create the documentation with `arc42-init`. If it exists in a folder that the tools do not know, see [Documentation folder](configuration.md#documentation-folder) |
| `Workspace already exists`                           | Continue with the existing documentation. `force: true` starts over with empty sections and moves the previous files to `.backup/` |
| `There are several arc42 workspaces in the project`  | Decide which one is right, and pass its folder as `targetFolder`. Then remove the others |
| `… is a link to …, which is outside the project`     | Replace the link with a real folder, or pass the target folder as `targetFolder`. [Why the tools refuse this](tools.md#how-the-tools-protect-your-content) |
| `Input validation error … expected one of …`         | The value must be exactly one of those named. Language codes are in upper case (`DE`), formats in lower case (`asciidoc`) |
| `targetFolder must be an absolute path`              | Use the full path, not `.` or `../project`                                        |
| `Section … changed since you read it`                | Somebody else changed the section. Read it again, merge the changes, and write it with the new revision |
| `oldText of edit … was not found` or `occurs … times` | Copy the text exactly from `get-section`, or include more of the text around it |
| `… is not encoded in UTF-8`                          | Convert the file to UTF-8 in your editor                                          |
| `Another process is writing this section`            | Try again. A lock that a crashed process left behind expires after 10 seconds     |
| `arc42-init did not finish`                          | The message names the backup folder. Copy missing files back from it, then delete the file `.incomplete` there |
| `config.yaml is not valid YAML`                      | Put quotes around the project name if it contains `:` or `#`                      |

## Docker

If the server stops right after the start, the option `-i` is missing: the server ends when its input is closed. See [Docker](docker.md), also for missing write permissions.

## Get help

Open an [issue on GitHub](https://github.com/h2nguyen/Arc42-Node-MCP-Server/issues). Please name your client, your operating system, the server version, and the output of `node --version`, and include the message.
