# load functions

## summary

load functions fetch data before a page or layout renders. +page.js and +layout.js run on server and client (universal). +page.server.js and +layout.server.js run only on the server.

## rules

- data is received in the component via the data prop typed with PageProps or LayoutProps
- server load runs first if both universal and server load exist in the same route
- universal load can return any value including class instances and component constructors
- server load return values must be serializable via devalue
- all load functions in a route run concurrently
- load functions rerun only when their tracked dependencies change

## examples

+page.js universal load:

```ts
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
	const res = await fetch(`/api/items/${params.id}`);
	if (!res.ok) error(404, 'Not found');
	return { item: await res.json() };
};
```

+page.server.js server load:

```ts
import * as db from '$lib/server/database';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	return { post: await db.getPost(params.slug) };
};
```

Consuming in page:

```svelte
<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<h1>{data.post.title}</h1>
```

## related

- load-universal-vs-server.md
- load-url.md
- load-fetch.md
- load-parent.md
- load-rerun.md
- load-streaming.md
- load-errors.md
