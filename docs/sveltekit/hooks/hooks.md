# Hooks

## summary

App-wide functions that SvelteKit calls in response to specific events. Three optional files: hooks.server.js, hooks.client.js, hooks.js.

## rules

- src/hooks.server.js — server-only hooks
- src/hooks.client.js — client-only hooks
- src/hooks.js — universal hooks (run on both)
- code at module level runs on app startup — useful for initializing db clients

## related

- hooks-handle.md
- hooks-handle-fetch.md
- hooks-handle-error.md
- hooks-reroute.md
- hooks-transport.md
- hooks-init.md
