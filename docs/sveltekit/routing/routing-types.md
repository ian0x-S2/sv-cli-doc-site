# $types

## summary

SvelteKit auto-generates $types.d.ts per route directory for type-safe load functions and page props. IDE tooling can insert types automatically.

## rules

- import PageProps, LayoutProps for component prop typing (since 2.16.0)
- import PageLoad, PageServerLoad, LayoutLoad, LayoutServerLoad for load function typing
- import RequestHandler for +server.js handler typing
- VS Code and LSP-compatible editors can infer types without manual annotation
- use svelte-check for CLI type checking

## examples

Typed page props:

```svelte
<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>
```

Typed page load:

```ts
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	return { slug: params.slug };
};
```

Typed server load:

```ts
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	return { slug: params.slug };
};
```

Typed layout load:

```ts
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = () => {
	return { sections: [] };
};
```

Typed request handler:

```ts
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
	return new Response('ok');
};
```

## related

- routing-page.md
- routing-layout.md
- routing-server.md
