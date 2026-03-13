# +server.js

## summary

Defines API routes (endpoints) by exporting HTTP verb handler functions. Returns a Response object. Runs only on the server.

## rules

- export GET, POST, PUT, PATCH, DELETE, OPTIONS, HEAD handlers
- each handler receives a RequestEvent and returns a Response
- export fallback to handle any unhandled HTTP methods
- +layout files do not affect +server.js files
- GET handler automatically handles HEAD requests (returns content-length)
- can coexist with +page files in the same directory — SvelteKit negotiates based on Accept header
- PUT/PATCH/DELETE/OPTIONS always handled by +server.js
- GET/POST/HEAD go to +server.js unless Accept header prioritises text/html

## examples

GET handler:

```ts
import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
	const min = Number(url.searchParams.get('min') ?? '0');
	const max = Number(url.searchParams.get('max') ?? '1');
	if (isNaN(max - min) || max < min) error(400, 'invalid range');
	return new Response(String(min + Math.random() * (max - min)));
};
```

POST handler:

```ts
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	const { a, b } = await request.json();
	return json(a + b);
};
```

Fallback handler:

```ts
import { text } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const fallback: RequestHandler = ({ request }) => {
	return text(`I caught your ${request.method} request!`);
};
```

## pitfalls

- OPTIONS handler: Vite injects CORS headers in dev but not in production — add them manually
- prefer form actions over POST endpoints for browser form submissions

## related

- routing.md
- routing-page.md
- form-actions.md
