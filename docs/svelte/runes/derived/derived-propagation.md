# Update Propagation

## summary

Svelte uses push-pull reactivity. State changes push notifications to dependents, but derived values only recompute when read.

## rules

- state changes notify dependents (push)
- derived values recompute lazily when accessed (pull)
- if the result is identical, downstream updates are skipped

## examples

```js
let count = $state(0);
let large = $derived(count > 10);
```

`large` recalculates only when accessed.

## related

- derived.md
- derived-dependencies.md
