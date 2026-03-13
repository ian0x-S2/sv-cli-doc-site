# handle

## summary

Runs on every server request. Controls routing, response transformation, and locals population. Defined in src/hooks.server.js.

## rules

- receives event and resolve — must return a Response
- call resolve(event) to let SvelteKit handle the route
- resolve() never throws — errors produce appropriate status responses
- use resolve(event, options) for transformPageChunk, filterSerializedResponseHeaders, preload
- populate event.locals to pass data to load functions and +server.js handlers
- use sequence() from @sveltejs/kit/hooks to compose multiple handle functions
- static assets and prerendered pages are not handled by SvelteKit

## examples

Basic:

```ts
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	if (event.url.pathname.startsWith('/custom')) {
		return new Response('custom response');
	}

	const response = await resolve(event);
	return response;
};
```

Populating locals:

```ts
export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = await getUserFromSession(event.cookies.get('sessionid'));

	const response = await resolve(event);
	response.headers.set('x-custom-header', 'potato');
	return response;
};
```

With resolve options:

```ts
export const handle: Handle = async ({ event, resolve }) => {
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('old', 'new'),
		filterSerializedResponseHeaders: (name) => name.startsWith('x-'),
		preload: ({ type, path }) => type === 'js' || path.includes('/important/')
	});
};
```

Multiple handle functions:

```ts
import { sequence } from '@sveltejs/kit/hooks';

export const handle = sequence(firstHandle, secondHandle);
```

## pitfalls

- modifying immutable response headers (e.g. from Response.redirect()) throws TypeError — clone the response first

## related

- hooks.md
- hooks-handle-fetch.md
- load-auth.md
