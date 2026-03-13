# Rest and Optional Parameters

## summary

Rest parameters match multiple segments. Optional parameters match zero or one segment.

## rules

- [...rest] matches zero or more path segments
- [[optional]] matches zero or one segment
- optional parameter cannot follow a rest parameter
- use a [...rest] catch-all route with error(404) to render nested +error.svelte for unmatched paths

## examples

Rest parameter:

```
/[org]/[repo]/tree/[branch]/[...file]
```

Request /sveltejs/kit/tree/main/docs/readme.md → params.file = 'docs/readme.md'

Custom 404 for nested routes:

```
src/routes/marx-brothers/
  [...path]/     ← catches unmatched paths
  chico/
  harpo/
  +error.svelte
```

```ts
// src/routes/marx-brothers/[...path]/+page.js
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
	error(404, 'Not Found');
};
```

Optional parameter:

```
src/routes/[[lang]]/home/+page.svelte
```

Matches both /home and /en/home

## pitfalls

- [...rest] matches zero segments — validate the value to avoid false matches
- [[optional]] after [...rest] is always unused — rest is greedy

## related

- routing-advanced.md
- routing-advanced-matchers.md
