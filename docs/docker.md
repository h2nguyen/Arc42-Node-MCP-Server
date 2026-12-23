# Docker

You can run the server in a container if you do not want to install Node.js 24. There is no published image, so build it first:

```bash
git clone https://github.com/h2nguyen/Arc42-Node-MCP-Server.git
cd Arc42-Node-MCP-Server
docker build -t arc42-node-mcp-server .
```

## Use it in an MCP client

The client starts the container. Mount your project to `/project`:

```json
{
  "mcpServers": {
    "arc42-mcp-server": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-v", "/path/to/your/project:/project",
        "arc42-node-mcp-server"
      ]
    }
  }
}
```

- **`-i` is required**: the server talks to the client over standard input, and ends when it is closed. Do not add `-t`, because a terminal changes the messages.
- **Paths are container paths**: the project is always `/project`. A `targetFolder` must also be a path in the container, so mount every project you want to work on.
- **Options of the server** follow the project path: `"arc42-node-mcp-server", "/project", "--docs-folder", "documentation/software"`.
- **Write permissions**: the server runs as user 1001, not as root. On Linux, this user often cannot write to your project. Then run the container as yourself: add `"--user", "1000:1000"` with the numbers that `id -u` and `id -g` print.

## Docker Compose

`docker-compose.yml` is for the development of this project. It mounts `./test-project` as the project to document.

| Service                 | Purpose                                                                        |
|-------------------------|--------------------------------------------------------------------------------|
| `arc42-node-mcp-server` | Build the image and run the server                                             |
| `dev`                   | Run the server from the source code, without a build. Restart it after a change |
| `mcp-inspector`         | Run the [MCP Inspector](mcp-inspector-testing.md) in a container               |

Create the project folder first. Otherwise Docker creates it, on Linux as root:

```bash
mkdir -p test-project
```

Run the server from the image. It waits for messages of an MCP client on standard input:

```bash
docker compose build
```

```bash
docker compose run --rm arc42-node-mcp-server
```

On Linux, add `--user "$(id -u):$(id -g)"` after `--rm`, for the reason given [above](#use-it-in-an-mcp-client).

Run the Inspector with your local build, and open **http://localhost:6274**. The server is already in the list:

```bash
npm install && npm run build
```

```bash
docker compose up mcp-inspector
```

- **Only your computer can open the Inspector**: the port is bound to `127.0.0.1`. Keep it that way, because the Inspector starts processes on request.
- **The Inspector needs Node.js 24.22.1 or later**: if your local `node:24-slim` image is older, run `docker compose pull mcp-inspector`.
- **On Linux, files that you create with the Inspector belong to root**, because this container runs as root.
