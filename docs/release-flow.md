# Clean Release Flow with Protected `main`-branch

## Step 1 – Prepare a Release Branch

Create a short-lived release branch from `main`:

```bash
git checkout main
git pull
git checkout -b release/2.1.1
```

On this branch:
- Bump the version in `package.json` and `package-lock.json`
- Update the version in `docs/arc42-docs/config.yaml`, and version and date in `docs/arc42-docs/arc42-documentation.adoc`
- Date the entry in `CHANGELOG.md`
- Add the release notes, `release_notes/RELEASE_v2.1.1.md`
- If the Claude skill changed, update the version in `.claude/skills/arc42-docs-mcp/SKILL.md`
- Commit

Example:

```bash
npm version patch --no-git-tag-version   # or minor, major
git add .
git commit -m "chore(release): 2.1.1"
```

> [!IMPORTANT]
> 
> `--no-git-tag-version` prevents that npm creates a tag now. The tag must name the commit on `main`, see [below](#why-not-tag-inside-the-pr).

## Step 2 – Open Pull Request → main

- PR from `release/2.1.1` → `main`
- CI runs
- Review happens
- Merge via squash or merge commit (team policy dependent)

Now the main contains:
- Final changelog
- Final version
- Release commit

## Step 3 – Create Tag

### Manual Tag After Merge

After PR is merged:

```bash
git checkout main
git pull
git tag v2.1.1
git push origin v2.1.1
```

The tag starts the CI workflow. When all checks have passed, its `publish` job publishes the package to npm.

Then create the GitHub release for the tag with the text of the release notes.

## Publishing to npm

The `publish` job uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers): GitHub Actions proves its identity to npm with a short-lived OIDC token. No npm access token and no one-time password are needed, and npm adds a provenance statement to the package.

### One-time setup

This is done: version 3.1.0 was published this way. You only need it again if the entry on npmjs.com gets lost, or if the repository or the workflow file is renamed.

On npmjs.com, sign in as a maintainer, open the page of the package (not your account settings), and choose the **Settings** tab. In the section **Trusted Publisher**, choose **GitHub Actions** and enter these values exactly:

| Field | Value |
|---|---|
| Organization or user | `h2nguyen` |
| Repository | `Arc42-Node-MCP-Server` |
| Workflow filename | `ci.yml` |
| Environment name | `npmjs.com` |
| Allowed actions | allow `npm publish` (not selected by default) |

Or create the same entry on your computer. This needs npm 11.15 or later and two-factor authentication on your npm account:

```bash
npm login
npm trust github @h2nguyen/arc42-node-mcp-server --repo h2nguyen/Arc42-Node-MCP-Server --file ci.yml --env npmjs.com --allow-publish
npm trust list @h2nguyen/arc42-node-mcp-server
```

> [!IMPORTANT]
>
> The entry expires if no publish succeeds within 2 days. Do the setup right before you push a release tag. If it has expired, delete the entry and create it again.

After the first successful release:
- Under **Settings** → **Publishing access**, select "Require two-factor authentication and disallow tokens"
- Revoke the old npm access token, and delete the secret `NPMJS_COM_ACCESS_TOKEN` on GitHub

### If publishing fails

- `E404 Not Found` or `ENEEDAUTH`: the entry on npmjs.com is missing, has expired, or does not match the table above
- After you fixed the entry, re-run the failed job. A new tag is not necessary

## Why Not Tag Inside the PR?

Because:
- The commit hash changes if using squash merge
- Tags must reference the final commit on main
- Tagging before merge risks mismatch

A release tag must always reference a commit that lives on main.
