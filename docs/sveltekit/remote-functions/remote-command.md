# command

## summary

Writes data to the server from anywhere — not tied to a form element. Prefer form where possible since form degrades gracefully without JavaScript.

## rules

- validate arguments with a Standard Schema
- cannot be called during render — only in event handlers and effects
- does not automatically refresh queries — explicitly call .refresh() or .set() or use .updates()
- cannot use redirect() inside command — return a redirect location object and handle it on the client if needed

## examples

Define:

```ts
// likes.remote.ts
import * as v from 'valibot';
import { query, command } from '$app/server';
import * as db from '$lib/server/database';

export const getLikes = query(v.string(), async (id) => {
	const [row] = await db.sql`SELECT likes FROM item WHERE id = ${id}`;
	return row.likes;
});

export const addLike = command(v.string(), async (id) => {
	await db.sql`UPDATE item SET likes = likes + 1 WHERE id = ${id}`;
	getLikes(id).refresh();
});
```

Call from event handler:

```svelte
<button
	onclick={async () => {
		try {
			await addLike(item.id);
		} catch {
			showToast('Something went wrong');
		}
	}}
>
	add like
</button>
```

Client-driven update:

```ts
await addLike(item.id).updates(getLikes(item.id));
```

Optimistic update:

```ts
await addLike(item.id).updates(getLikes(item.id).withOverride((n) => n + 1));
```

## pitfalls

- commands cannot be called during render

## related

- remote-functions.md
- remote-query.md
- remote-form.md
