# Matchers

## summary

Matchers validate route parameters. Define a match(param) function in src/params/ and apply it with [param=type] syntax.

## rules

- file in src/params/fruit.js → use as [page=fruit] in routes
- match() returns true if the parameter is valid
- if no match, SvelteKit tries other routes before returning 404
- matchers run on both server and client
- .test.js and .spec.js files in src/params are ignored as matchers

## examples

```ts
// src/params/fruit.ts
import type { ParamMatcher } from '@sveltejs/kit';

export const match: ParamMatcher = (param) => {
	return param === 'apple' || param === 'orange';
};
```

Route using matcher:

```
src/routes/fruits/[page=fruit]/+page.svelte
```

## related

- routing-advanced.md
- routing-advanced-sorting.md
