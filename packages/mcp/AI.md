# AI usage guide for @wawjs/ngx-prime-mcp

Context for Codex, Claude Code, Cursor and other coding agents. `@wawjs/ngx-prime-mcp` is a Model Context
Protocol (MCP) server that gives an agent the documentation of every `@wawjs/ngx-prime` component: props,
events, methods, templates, style tokens, pass-through options and examples. It runs over stdio.

## Agent instructions

Add it to the MCP configuration of the agent (for example `.mcp.json` or the client's settings):

```json
{
  "mcpServers": {
    "ngx-prime": { "command": "npx", "args": ["-y", "@wawjs/ngx-prime-mcp"] }
  }
}
```

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- Before writing a `@wawjs/ngx-prime` component, ask the `ngx-prime` MCP server for it (component lookup, props,
  events, templates, examples) instead of guessing inputs from memory. Its data is the library's own
  `components.json`.
- Migration questions (`get_migration_guide`, `migrate_v18_to_v19`, `migrate_v19_to_v20`, `migrate_v20_to_v21`)
  describe the PrimeNG history the library continues from. They do not describe `@wawjs/ngx-prime` releases:
  read `CHANGELOG.md` and `BREAKING.md` of `@wawjs/ngx-prime` for those.
- The server writes only MCP messages to stdout. Never add logging that prints to stdout.
```

## Boundaries

- The generic tools (component, guide, search, example) come from `@wawjs/css-prime-mcp`; this package adds the
  Angular data and the migration tools.
- The server is a development tool: do not import it into an app or ship it with one.
- It needs Node 24 or newer and holds no secret.
- Keep the package version in step with `@wawjs/ngx-prime` (Angular major `22`): the bundled data describes that
  release.
