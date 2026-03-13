# +page files

## summary

+page.svelte defines a page component. +page.js runs load on server and client. +page.server.js runs load only on the server and can export form actions.

## rules

- pages are rendered on server (SSR) for initial request and browser (CSR) for navigation
- use <a> tags for navigation — no <Link> component needed
- data from load is received via the data prop typed with PageProps
- params prop available since 2.24, typed from route parameters
- +page.js can export prerender, ssr, csr page options
- +page.server.js return values must be serializable via devalue
- +page.server.js can export actions for form handling

## examples

Basic page:

```svelte
<!-- src/routes/+page.svelte -->
<h1>Hello world</h1>
<a href="/about">About</a>
```

With data:

```svelte
<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>{data.title}</h1>
```

+page.js load:

```ts
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	if (params.slug === 'hello-world') {
		return { title: 'Hello world!' };
	}
	error(404, 'Not found');
};
```

+page.server.js load:

```ts
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const post = await getPostFromDatabase(params.slug);
	if (post) return post;
	error(404, 'Not found');
};
```

## pitfalls

- +page.server.js return values must be serializable — no class instances or functions

## related

- routing.md
- routing-layout.md
- routing-error.md
- load.md
- form-actions.md
