# Errors and redirects in load

## summary

Use error() for expected errors and redirect() for redirects. Both throw exceptions that stop execution immediately.

## rules

- error(status, message) throws — renders nearest +error.svelte
- redirect(status, location) throws — do not use inside try/catch blocks
- unexpected errors invoke handleError and return 500
- use goto() for programmatic navigation outside of load

## examples

Expected error:

```ts
import { error } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals }) => {
	if (!locals.user) error(401, 'not logged in');
	if (!locals.user.isAdmin) error(403, 'not an admin');
};
```

Redirect:

```ts
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals }) => {
	if (!locals.user) redirect(307, '/login');
};
```

## pitfalls

- do not use redirect() inside a try/catch block — it throws internally and will be caught

## related

- load.md
- routing-error.md
