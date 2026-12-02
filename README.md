# dsh-title-cwd

Show the current session's project directory in the DeepSeek Harness conversation title bar.

A tiny [DeepSeek Harness](https://github.com/deepseek-ai) (DSH) Web client plugin: the session's own working directory appears as grey text next to the conversation title, so every session shows which project it belongs to without opening the sidebar.

## Features

- Always visible in the title bar, as a single line of grey text.
- Reads the session summary's `cwd` — the same value the sidebar uses for Workspace grouping.
- Truncates from the left, so the project name stays readable; hover for the full path.
- Sits after the subagent and background-job actions, so a crowded header sacrifices this passive text before interactive buttons.
- Uses the host theme token for the grey, so light and dark themes follow automatically.
- No dependencies, no build step, no session writes, no network or model requests.

## Install

Requires a DSH Web profile (verified with DSH `0.2.2-rc.5`).

1. Open **Plugins** in the sidebar, choose **Add plugin**, and point it at this directory.
2. Or ask the agent to run `plugin_manager` with `action: install_bundle` and this directory as `target`.
3. Refresh the page if the title bar does not update by itself.

There is no configuration. Disabling or removing the bundle restores the header immediately.

## Behavior

- **Where**: `conversation.session.header.actions`, order `30` — after the preset label, subagent list, and background jobs.
- **Width**: `min(30cqi, 320px)`, shrinking to `min(24cqi, 200px)` at ≤720px and `140px` at ≤540px.
- **Overflow**: leading ellipsis with the tail kept; the full path is in the native tooltip.
- **No directory**: nothing is rendered.

## Limitations

- A brand-new empty session renders no title bar, so the path appears only once the conversation starts.
- The full path is only reachable by hovering; there is no click or copy action.
- On very narrow headers the title cluster clips from the right, and this passive text is clipped first.
- Untitled sessions fall back to the directory basename as their title, so title and path may repeat.
- Built against the DSH `0.2.2-rc.5` client contract; other versions may change it.

## Development

Written in TypeScript, built with esbuild into `lib/`:

| Path | Purpose |
|---|---|
| `src/client.ts` | Client module: slot registration and renderer |
| `src/index.ts` | Host half (intentionally empty) |
| `scripts/build.mjs` | Emits `lib/index.js` (ESM) and `lib/client.js` (DSH ModuleLoader wrapper) |
| `scripts/check.mjs` | Manifests, icon, and a loader smoke test |

```sh
npm ci
npm run build      # compile src/ to lib/
npm run typecheck  # tsc --noEmit against the DSH client contract
npm run check      # typecheck + build + static checks
```

The client half is type-checked against the real DSH slot contract: `@deepseek-ai/dsh-client-ui-*` and `@deepseek-ai/dsh-client-store` are pinned to `0.2.2-rc.5`, the DSH version this plugin targets, so `sessionId`, `useSessions`, and the registered slot options are checked at build time. Bump those dev dependencies together with DSH.

`lib/` is committed so the plugin can be installed from a checkout without building. To iterate, install this directory through Plugin Manager once (it is linked, not copied). DSH republishes a changed client bundle through its HMR stat poll; refresh the page if edits do not show up.

## License

[MIT](LICENSE)
