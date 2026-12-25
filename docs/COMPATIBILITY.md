# Compatibility with other harnesses

English · [简体中文](COMPATIBILITY.zh-CN.md)

_Applies to Thinking Harness v0.3.0 (reviewed 2026-12-25)._

Thinking Harness is packaged first for **Antigravity** as a plugin + MCP App. Its MCP server and UI bundle are reusable, but support depends on what the host harness implements. **Supporting MCP tools alone is not enough for the interactive canvas**; the full experience also requires **MCP Apps (SEP-1865)** support in the host.

## Support levels

| Harness capability | What you get | Status |
| :--- | :--- | :--- |
| **Antigravity** | Packaged plugin install, automatic rules and skills, side-pane and full-page canvas | **Full — primary target** |
| **Another MCP Apps (SEP-1865) host** | Standard stdio MCP server and `ui://thinking-harness/app.html` UI can be reused after manual registration. Antigravity-specific metadata, auto-loaded rules and skills, and pane placement need adaptation and verification. | **Portable core — adaptation required** |
| **MCP tools/resources only** | Tool calls such as `harness_canvas` and `harness_get_state` may work; there is no interactive canvas. | **Partial — tools only** |
| **No MCP support** | Requires a host-specific adapter. | **Not compatible out of the box** |

There is no verified cross-harness test matrix yet. At the time of writing, DeepSeek Harness 0.3.0-rc.4 bridges MCP tools and resources to the model, but no MCP Apps view renderer was found in the installed packages; treat it as tool-level only until adapted. Check the installed version of any host before relying on MCP Apps support.

## Reusable core vs. Antigravity integration

The portable core:

- `server/index.mjs` — standard stdio MCP server. Start it with `node server/index.mjs --data-dir=<writable directory>`; without `--data-dir`, data goes to `<repo>/.data`.
- `dist/app.html` — self-contained MCP Apps UI. The server registers it as `ui://thinking-harness/app.html` and references it through standard `_meta.ui.resourceUri`.
- `ui/src/` — MCP Apps client code built on `@modelcontextprotocol/ext-apps`, with capability checks for optional host features.

Antigravity-specific integration that another host may need to adapt or replace:

- `plugin.json` and `mcp_config.json` (the latter uses the `${PLUGIN_ROOT}` / `${PLUGIN_DATA}` placeholders)
- `_meta["com.google.antigravity/ui"]` entry points for `aux_pane` and `global`
- automatic loading of `rules/AGENTS.md` and the bundled `skills/`

For a manual MCP setup, install the runtime dependencies and let the host launch the server in its own configuration format:

```bash
npm install --omit=dev
node server/index.mjs --data-dir=/absolute/path/to/thinking-harness-data
```

## Let your harness's agent install it

Copy this prompt into the chat of the AI agent that operates your harness. It asks the agent to inspect its host first, use native plugin or MCP mechanisms where possible, and report missing capability instead of pretending the visual canvas works.

```text
Please install and adapt https://github.com/Zgh332358/thinking-harness for this harness.

This repository is packaged as an Antigravity plugin. Its core is the stdio MCP server in server/index.mjs; its UI is dist/app.html (MCP App resource: ui://thinking-harness/app.html). Read the repository's compatibility notes first, then inspect this harness's version, plugin/MCP setup, and MCP Apps (SEP-1865) support.

- If MCP Apps is supported: register the MCP server using this harness's native configuration format, use a separate writable data directory, and surface the UI (side pane first, otherwise the main panel).
- If only ordinary MCP tools are supported: connect harness_canvas, harness_get_state, and related tools; explain that the interactive canvas is unavailable, and do not claim full compatibility.
- If MCP Apps or UI embedding is unavailable: reuse the existing server/schema/UI and build the smallest native adapter you can. If that is not practical, tell me exactly what is missing.

Do not rewrite the existing server or diagram logic; limit changes to the adapter and leave unrelated configuration alone. When done, verify the MCP connection, tool calls, and UI loading, and report what changed, how to open it, and remaining limitations.
```

A successful setup should verify that the MCP server is listed, the model can call `harness_get_state` / `harness_canvas`, and the canvas actually opens. If only the tools work, report that as a tool-only setup, not full compatibility.
