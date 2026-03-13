# Effect Dependencies

## summary

Dependencies are automatically tracked. Any reactive value read synchronously inside an effect becomes a dependency.

## rules

- synchronous reads are tracked
- values read inside setTimeout, await, or async callbacks are NOT tracked

## examples

```js
let count = $state(0);

$effect(() => {
	console.log(count);
});
```

When `count` changes the effect reruns.

## related

- effect.md
- effect-anti-patterns.md
