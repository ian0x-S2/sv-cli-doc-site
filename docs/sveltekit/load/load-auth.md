# Authentication in load

## summary

Auth guards in layout load are not reliable alone because layout loads do not rerun on every navigation. Use hooks for broad protection or page server load for route-specific guards.

## rules

- layout load does not rerun on every request — do not rely on it as the only auth check
- layout and page load run concurrently unless await parent() is called — a thrown layout error does not prevent page load from running
- use hooks to protect multiple routes before any load runs
- use +page.server.js load for route-specific auth guards
- use getRequestEvent() to access the current request in shared auth utilities

## examples

Shared auth utility using getRequestEvent:

```ts
// src/lib/server/auth.ts
import { redirect } from '@sveltejs/kit';
import { getRequestEvent } from '$app/server';

export function requireLogin() {
	const { locals, url } = getRequestEvent();
	if (!locals.user) {
		const params = new URLSearchParams({ redirectTo: url.pathname + url.search });
		redirect(303, `/login?${params}`);
	}
	return locals.user;
}
```

Using in load:

```ts
import { requireLogin } from '$lib/server/auth';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	const user = requireLogin();
	return { message: `hello ${user.name}!` };
};
```

## pitfalls

- layout load auth guards require every child page to call await parent() to be reliable — this adds waterfall overhead

## related

- load.md
- load-errors.md
- routing-layout.md
