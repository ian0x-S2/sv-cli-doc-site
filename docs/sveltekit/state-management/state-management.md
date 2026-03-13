# State Management

## summary

SvelteKit runs on both server and client. Shared module-level state on the server is dangerous — it leaks between users. Use cookies, context API, reactive $derived, and URL params for safe state management.

## rules

- never store user data in module-level variables on the server — it is shared across all requests
- load functions must be pure — no side effects, no writing to global state
- use context API (setContext/getContext) to share state safely across the component tree during SSR
- component and page state is preserved across navigations — use $derived for values that depend on props
- use URL search params for state that should survive reload or affect SSR
- use snapshots for ephemeral UI state that should persist across back/forward navigation

## examples

Dangerous — shared server state:

```ts
// NEVER DO THIS in +page.server.js
let user; // shared across all requests

export function load() {
	return { user };
}
```

Safe — return data from load:

```ts
export const load: PageLoad = async ({ fetch }) => {
	const res = await fetch('/api/user');
	return { user: await res.json() };
};
```

## related

- state-context.md
- state-url.md
- state-preserved.md
- state-snapshots.md
- context.md
- load.md
