# Storing State in the URL

## summary

URL search parameters are the right place for state that should survive reload, be shareable, or affect SSR — such as filters, sort order, or pagination.

## rules

- use URL search params for persistent or SSR-relevant UI state
- set via <a href>, <form action>, or goto('?key=value')
- read in load functions via url.searchParams
- read in components via page.url.searchParams

## examples

Navigating with params:

```ts
import { goto } from '$app/navigation';

goto('?sort=price&order=ascending');
```

Reading in load:

```ts
import type { PageLoad } from './$types';

export const load: PageLoad = ({ url }) => {
	const sort = url.searchParams.get('sort');
	return { sort };
};
```

Reading in component:

```svelte
<script>
	import { page } from '$app/state';

	const sort = $derived(page.url.searchParams.get('sort'));
</script>
```

## related

- state-management.md
- load-url.md
