# Rerunning load functions

## summary

SvelteKit tracks dependencies of each load function and reruns only when they change. Dependencies include params, url properties, fetch URLs, depends() keys, and parent load results.

## rules

- load reruns when accessed params properties change
- load reruns when accessed url properties change (pathname, search, searchParams)
- load reruns when a fetched URL is invalidated
- load reruns when a depends() key is invalidated
- load reruns when a parent load reruns
- use untrack() to exclude a value from dependency tracking
- use invalidate(url) to manually rerun loads depending on a URL
- use invalidateAll() to rerun all active load functions
- dependency tracking stops after load returns — do not access params inside streamed promises

## examples

Custom dependency key:

```ts
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, depends }) => {
	depends('app:random');
	const res = await fetch('https://api.example.com/random-number');
	return { number: await res.json() };
};
```

Manual invalidation:

```ts
import { invalidate, invalidateAll } from '$app/navigation';

invalidate('app:random');
invalidateAll();
```

Untracking a dependency:

```ts
import type { PageLoad } from './$types';

export const load: PageLoad = ({ untrack, url }) => {
	if (untrack(() => url.pathname === '/')) {
		return { message: 'Welcome!' };
	}
};
```

## related

- load.md
- load-parent.md
