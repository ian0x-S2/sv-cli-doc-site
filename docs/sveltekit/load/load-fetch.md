# fetch in load

## summary

load functions receive a fetch wrapper with extra capabilities: credentialed server requests, relative URLs, direct handler calls, and SSR response inlining.

## rules

- inherits cookie and authorization headers from the page request
- supports relative URLs on the server
- internal +server.js requests skip HTTP overhead on the server
- during SSR, responses are inlined into HTML and reused during hydration
- always use load's fetch, not the native fetch, inside load functions

## examples

```ts
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const res = await fetch(`/api/items/${params.id}`);
	return { item: await res.json() };
};
```

## related

- load.md
- load-rerun.md
- routing-server.md
