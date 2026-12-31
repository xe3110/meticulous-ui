# meticulous-ui MCP server

An [MCP](https://modelcontextprotocol.io) server that gives AI coding tools the real API of meticulous-ui: components, props, hooks, utilities, icons, palettes and tokens. It answers questions, generates code and checks code against the library.

It ships inside the `meticulous-ui` package, so its answers match the version it comes with. It needs Node 18 or later and no API key. It makes no outgoing connections, writes no files, and reads none of your files unless you pass `--project`.

## Set up your client

Start command:

```bash
npx -y meticulous-ui@latest mcp
```

If your project already has a version of meticulous-ui that includes the server, drop `@latest` to run the installed version. With an older version installed, plain `npx meticulous-ui mcp` fails with "could not determine executable to run". Keep `@latest`, and add `--project` so that answers account for your version.

### Claude Code

```bash
claude mcp add meticulous-ui -- npx -y meticulous-ui@latest mcp
```

Add `--scope project` before the name to share it with your team through [`.mcp.json`](configs/claude-code/.mcp.json).

### Cursor

Add to `.cursor/mcp.json` in the project, or `~/.cursor/mcp.json` for all projects ([example](configs/cursor/mcp.json)):

```json
{
  "mcpServers": {
    "meticulous-ui": { "command": "npx", "args": ["-y", "meticulous-ui@latest", "mcp"] }
  }
}
```

### Codex

```bash
codex mcp add meticulous-ui -- npx -y meticulous-ui@latest mcp
```

Or add to `~/.codex/config.toml` ([example](configs/codex/config.toml)):

```toml
[mcp_servers.meticulous-ui]
command = "npx"
args = ["-y", "meticulous-ui@latest", "mcp"]
```

### Antigravity

Open **Manage MCP Servers**, then **View raw config**. That file is `~/.gemini/config/mcp_config.json`, or `.agents/mcp_config.json` for one workspace. Use the same JSON as Cursor ([example](configs/antigravity/mcp_config.json)).

### VS Code

Add to `.vscode/mcp.json` ([example](configs/vscode/mcp.json)). The top-level key is `servers`:

```json
{
  "servers": {
    "meticulous-ui": { "type": "stdio", "command": "npx", "args": ["-y", "meticulous-ui@latest", "mcp"] }
  }
}
```

Newer VS Code versions also read `.mcp.json` in the workspace root, in the Claude Code format.

## Options

| Option | Effect |
| --- | --- |
| `--project <folder>` | Reads `package.json` in the folder, and the installed version of meticulous-ui. Answers then account for that version. STDIO only |
| `--http` | Serves Streamable HTTP at `/mcp` instead of STDIO |
| `--port <number>` | HTTP port. Default: `PORT`, or 3333 |
| `--host <address>` | HTTP address. Default: `127.0.0.1` |
| `--allow-origin <origin>` | Browser origin that may call the server. Repeatable, or `*` |
| `--log <level>` | `silent`, `error`, `info` or `debug`. Logs go to stderr |

## Tools

| Tool | Use |
| --- | --- |
| `search_library` | Search everything in plain language |
| `list_components` | Components by category |
| `get_component_details` | Props, types, defaults, accessibility, known problems, examples |
| `search_hooks`, `search_utilities`, `search_icons` | Search one kind of export |
| `get_color_palette` | Palette shades and values |
| `get_usage_example` | Checked examples for any export |
| `generate_component_usage`, `generate_form`, `generate_page` | Complete, checked React code |
| `recommend_components` | Components for a described screen, and what the library lacks |
| `get_design_tokens`, `recommend_design_tokens` | Tokens by group or by need |
| `get_component_composition` | Worked combinations, such as a confirmation dialog |
| `find_similar_components` | Library replacements for a custom component |
| `validate_component_usage` | Check imports, props, values, icons and tokens in code |
| `troubleshoot_issue` | Match a symptom to confirmed problems |
| `suggest_optimization` | Reuse, accessibility, tokens, performance and bundle size |
| `get_package_info`, `get_import_path` | Install, setup and imports |
| `get_migration_guide` | API differences between two versions |
| `inspect_project` | Check a `package.json` you pass in |

**Resources**: `meticulous://documentation`, `components`, `hooks`, `utilities`, `icons`, `colors`, `design-system`, `examples`, `changelog`. Single entries: `meticulous://components/{name}`, `functions/{name}`, `guides/{name}`.

**Prompts**: `build_page`, `build_form`, `build_dashboard`, `review_implementation`, `replace_custom_components`, `debug_implementation`.

## Example conversations

> **Build a signup form with email, a strong password and confirmation.**

The assistant calls `generate_form` with three fields, then `validate_component_usage` on the result. The form checks the email, the password rules and that both passwords match.

> **Show a success message after saving. `Toast.success()` throws.**

`troubleshoot_issue` reports that `Toast` has no such method. `get_component_composition` returns a toast manager built on `ToastContainer`.

> **I need an admin page with a sidebar, a revenue chart and a user table.**

`recommend_components` returns `Sidebar` and `Table`, and says that the library has no charts. The assistant asks which chart library to use.

> **We are on 3.10.0. What changes if we upgrade?**

`get_migration_guide` lists the breaking changes, new exports and changed prop types, and names the releases that the changelog does not cover.

## Run it as a remote server

```bash
npx -y meticulous-ui@latest mcp --http --port 3333
```

For a container, use the [Dockerfile](configs/remote/Dockerfile):

```bash
docker build -t meticulous-ui-mcp mcp/configs/remote
docker run -p 3333:3333 meticulous-ui-mcp
```

Clients then connect to `https://your-host/mcp`:

- Claude Code: `claude mcp add --transport http meticulous-ui https://your-host/mcp`
- Cursor: `{ "url": "https://your-host/mcp" }`
- Codex: `url = "https://your-host/mcp"`
- Antigravity: `{ "serverUrl": "https://your-host/mcp" }`
- VS Code: `{ "type": "http", "url": "https://your-host/mcp" }`

The server keeps no sessions, so any number of instances can run behind a load balancer. `GET /health` is for health checks. It has no login and no rate limit. Everything it serves is public, but put a proxy with TLS and rate limiting in front of it.

## How it works

```
src/, index.d.ts, stories/, README ──► scripts/extract.ts ──┐
published versions ──► scripts/build-history.ts ────────────┼─► generated/knowledge.json ──► server
curated/ (advice, known problems, compositions) ────────────┘                           └──► public/llms*.txt
```

| Folder | Content |
| --- | --- |
| `scripts/` | Extraction, history, bundle and `llms.txt` builds |
| `curated/` | Knowledge that the source cannot express. `history.json` is generated and committed |
| `src/knowledge/` | Types, store and search index |
| `src/analysis/` | Validation, import fixes, optimization, migration and project checks |
| `src/codegen/` | Form, page and component generators |
| `src/tools/`, `resources.ts`, `prompts.ts` | What clients see |
| `src/http.ts`, `cli.ts` | Transports and command line |
| `test/` | Tests |

The bundle has no runtime dependencies. The MCP SDK, Zod and the Babel parser are compiled into `dist/mcp/cli.js`.

## Contributing

You need Node 22.18 or later, which runs TypeScript directly.

```bash
npm run mcp:knowledge   # rebuild the knowledge base from the source
npm run mcp -- --log debug
npm run mcp:typecheck
npm run build && npm run mcp:test
```

The tests render generated code with the built library, so they need `npm run build` first.

- **You changed a component, prop or story:** run `npm run mcp:llms` and commit `public/`. Extraction picks the change up. `node mcp/scripts/build-knowledge.ts --report` lists examples that do not match the API.
- **You found a library problem:** add it to `curated/limitations.ts` and prove it in `test/limitations.test.ts`. When the library is fixed, that test fails. Move the entry to `fixedLimitations` with `lastAffected`, so that users of older versions still get the answer, and prove the fix in `test/library-fixes.test.ts`.
- **You add a tool:** define it with `defineTool` in `src/tools/`, add it to a list there, and add a call to `test/tools.test.ts`. Return the facts in `data` and the same facts as Markdown in `text`. Throw `RequestError` for mistakes the model can correct.
- **After a release:** run `npm run mcp:history` and commit `curated/history.json`. It downloads every published version.

To test the built package as users get it:

```bash
npm run predist
MCP_CLI=$PWD/dist/mcp/cli.js node --test mcp/test/transports.test.ts
```
