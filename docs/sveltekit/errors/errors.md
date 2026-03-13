# Errors

## summary

SvelteKit distinguishes expected errors (created with error()) from unexpected errors (any other thrown exception). Each renders differently and follows a different error boundary path.

## rules

- expected errors: use error(status, message) from @sveltejs/kit — throws internally, renders nearest +error.svelte
- unexpected errors: go through handleError hook, expose only { message: 'Internal Error' } by default
- error() accepts a string or object as second argument
- customize fallback error page via src/error.html using %sveltekit.status% and %sveltekit.error.message%
- errors in handle or +server.js return JSON or fallback HTML depending on Accept header
- errors in root +layout load use the fallback error page, not +error.svelte
- rendering errors (experimental, since 2.54): enable handleRenderingErrors in config to catch component render errors in +error.svelte boundaries
- when handleRenderingErrors is enabled, page.error is not updated — error is passed as prop to +error.svelte

## examples

Expected error in load:

```ts
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const post = await db.getPost(params.slug);
	if (!post) error(404, 'Not found');
	return { post };
};
```

Custom error shape:

```ts
// src/app.d.ts
declare global {
	namespace App {
		interface Error {
			message: string;
			code: string;
			id: string;
		}
	}
}
export {};
```

Error with extra properties:

```ts
error(404, { message: 'Not found', code: 'NOT_FOUND' });
```

Rendering error boundary (experimental):

```svelte
<!-- +error.svelte when handleRenderingErrors is enabled -->
<script>
	let { error } = $props();
</script>

<h1>{error.message}</h1>
```

Enable rendering error handling:

```js
// svelte.config.js
export default {
	kit: {
		experimental: { handleRenderingErrors: true }
	}
};
```

## pitfalls

- do not use throw error(...) — error() throws itself (SvelteKit 2+)
- unexpected errors log stack traces on the server but never expose them to the client

## related

- routing-error.md
- hooks-handle-error.md
- load-errors.md
