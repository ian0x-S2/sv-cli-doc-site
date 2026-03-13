# query

## summary

Reads dynamic data from the server. Returns a promise-like object with loading, error, and current properties. Queries are cached while on the page.

## rules

- validate arguments with a Standard Schema
- queries are cached — getPosts() === getPosts() while on the page
- refresh via .refresh() to re-fetch from server
- use query.batch to solve n+1 problems by batching simultaneous requests
- cannot use query on pages with export const prerender = true

## examples

Define:

```ts
// data.remote.ts
import * as v from 'valibot';
import { query } from '$app/server';
import * as db from '$lib/server/database';

export const getPosts = query(async () => {
	return await db.sql`SELECT title, slug FROM post ORDER BY published_at DESC`;
});

export const getPost = query(v.string(), async (slug) => {
	const [post] = await db.sql`SELECT * FROM post WHERE slug = ${slug}`;
	if (!post) error(404, 'Not found');
	return post;
});
```

Use with await:

```svelte
<script>
	import { getPosts } from './data.remote';
</script>

{#each await getPosts() as { title, slug }}
	<li><a href="/blog/{slug}">{title}</a></li>
{/each}
```

Reactive argument:

```svelte
<script lang="ts">
	import { getPost } from '../data.remote';

	let { params } = $props();
	const post = $derived(await getPost(params.slug));
</script>
```

Refresh:

```svelte
<button onclick={() => getPosts().refresh()}>Check for new posts</button>
```

Batched query:

```ts
export const getWeather = query.batch(v.string(), async (cityIds) => {
	const weather = await db.sql`SELECT * FROM weather WHERE city_id = ANY(${cityIds})`;
	const lookup = new Map(weather.map((w) => [w.city_id, w]));
	return (cityId) => lookup.get(cityId);
});
```

## pitfalls

- accessing params/url inside query to determine authorization is unsafe — queries are not re-run on navigation unless argument changes

## related

- remote-functions.md
- remote-command.md
