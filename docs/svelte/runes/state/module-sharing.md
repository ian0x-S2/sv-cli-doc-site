# Sharing State Across Modules

## summary

Reactive state declared with `$state` can only be exported safely if it is not reassigned directly.

## rules

- directly exported state cannot be reassigned
- objects can be exported if only their properties mutate
- alternative pattern is exporting getter functions

## examples

Exporting object state:

```js
export const counter = $state({ count: 0 });

export function increment() {
	counter.count += 1;
}
```

Getter pattern:

```js
let count = $state(0);

export function getCount() {
	return count;
}

export function increment() {
	count += 1;
}
```

## related

- state.md
