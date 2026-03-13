# Server-Only Modules

## summary

Prevents sensitive code from leaking into browser bundles. SvelteKit statically analyzes imports and errors if server-only code is reachable from public-facing files.

## rules

- $env/static/private and $env/dynamic/private can only be imported in server-only files
- $app/server can only be imported in server-only files
- make a module server-only by adding .server to filename (secrets.server.js) or placing in $lib/server/
- SvelteKit errors at build time if a public file imports server-only code directly or transitively
- illegal import detection is disabled when process.env.TEST === 'true' (Vitest)
- works with dynamic imports including interpolated ones

## examples

Server-only module:

```ts
// $lib/server/secrets.ts
export const apiKey = process.env.SECRET_API_KEY;
```

Or with .server suffix:

```ts
// src/lib/auth.server.ts
export function validateSession(token: string) { ... }
```

Safe usage — only in server files:

```ts
// +page.server.ts
import { apiKey } from '$lib/server/secrets';
```

Build-time error — importing through a public file:

```ts
// src/routes/utils.js — public file
export { apiKey } from '$lib/server/secrets'; // ← error
```

## pitfalls

- transitive imports are checked — even if you only use a safe export, importing a module that also exports secret values will trigger the error
- use import type to import types from server modules without triggering the check

## related

- hooks-handle.md
- load.md
- routing-page.md
