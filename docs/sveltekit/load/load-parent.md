# Parent data in load

## summary

load functions can access data from parent layout load functions via await parent(). Avoid calling parent() before independent async work to prevent waterfalls.

## rules

- parent() returns merged data from all parent layout load functions
- in +page.server.js and +layout.server.js, parent() returns data from parent +layout.server.js files only
- in +page.js and +layout.js, parent() returns data from parent +layout.js files (and +layout.server.js if not shadowed)
- call independent async work before await parent() to avoid waterfalls
- a load that calls parent() reruns if any parent load reruns

## examples

```ts
// src/routes/+layout.js
import type { LayoutLoad } from './$types';
export const load: LayoutLoad = () => ({ a: 1 });
```

```ts
// src/routes/abc/+layout.js
import type { LayoutLoad } from './$types';
export const load: LayoutLoad = async ({ parent }) => {
	const { a } = await parent();
	return { b: a + 1 };
};
```

```ts
// src/routes/abc/+page.js — avoid waterfall
import type { PageLoad } from './$types';
export const load: PageLoad = async ({ parent, params }) => {
	const data = await getData(params); // run first — independent
	const parentData = await parent(); // run after
	return { ...data, meta: { ...parentData.meta, ...data.meta } };
};
```

## pitfalls

- calling await parent() before unrelated async work creates unnecessary waterfalls

## related

- load.md
- load-rerun.md
