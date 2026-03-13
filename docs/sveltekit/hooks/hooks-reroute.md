# reroute

## summary

Runs before handle and translates URLs to different route pathnames without changing the browser address bar. Defined in src/hooks.js (universal).

## rules

- return a new pathname to reroute — return nothing to use the original
- does not change event.url or the browser address bar
- must be pure and idempotent — SvelteKit caches results on the client
- can be async since v2.18 — use the provided fetch argument, not native fetch
- params and id are unavailable to handleFetch when rerouting because route is not yet resolved

## examples

Static reroute map:

```ts
// src/hooks.js
import type { Reroute } from '@sveltejs/kit';

const translated: Record<string, string> = {
	'/de/ueber-uns': '/de/about',
	'/fr/a-propos': '/fr/about'
};

export const reroute: Reroute = ({ url }) => {
	if (url.pathname in translated) {
		return translated[url.pathname];
	}
};
```

Async reroute:

```ts
export const reroute: Reroute = async ({ url, fetch }) => {
	if (url.pathname === '/api/reroute') return;
	const api = new URL('/api/reroute', url);
	api.searchParams.set('pathname', url.pathname);
	const result = await fetch(api).then((r) => r.json());
	return result.pathname;
};
```

## pitfalls

- side effects in reroute will cause bugs — result is cached per unique URL

## related

- hooks.md
- hooks-handle.md
