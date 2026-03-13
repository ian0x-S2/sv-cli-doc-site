# init

## summary

Runs once when the server starts or the app loads in the browser. Use for async initialization like database connections.

## rules

- defined in hooks.server.js (server) or hooks.client.js (client)
- async init in the browser delays hydration — keep it fast
- equivalent to top-level await in environments that support it

## examples

```ts
// src/hooks.server.js
import * as db from '$lib/server/database';
import type { ServerInit } from '@sveltejs/kit';

export const init: ServerInit = async () => {
	await db.connect();
};
```

## related

- hooks.md
