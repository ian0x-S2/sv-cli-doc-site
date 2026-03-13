# config

## summary

Adapter-specific deployment configuration per route. Top-level keys are merged across layout and page — nested objects are not deep merged.

## rules

- shape depends on the adapter being used
- import the adapter's Config interface for type safety
- top-level keys are merged — child page overrides specific keys from parent layout
- nested objects are replaced entirely, not merged deeply

## examples

```ts
// src/routes/+layout.js
export const config = {
	runtime: 'edge',
	regions: 'all',
	foo: { bar: true }
};
```

```ts
// src/routes/+page.js — overrides layout config
export const config = {
	regions: ['us1', 'us2'],
	foo: { baz: true }
};
// result: { runtime: 'edge', regions: ['us1', 'us2'], foo: { baz: true } }
```

Typed with adapter:

```ts
import type { Config } from 'some-adapter';

export const config: Config = {
	runtime: 'edge'
};
```

## pitfalls

- nested objects are not deep merged — the entire nested object is replaced by the child value

## related

- page-options.md
