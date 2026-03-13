# $effect.root

## summary

Creates an effect scope that is not automatically cleaned up. Useful for manually controlled effects outside component lifecycle.

## rules

- effects inside are not tied to component lifecycle
- must be manually destroyed by calling the returned function

## examples

```js
const destroy = $effect.root(() => {
	$effect(() => {
		setup();
	});

	return () => {
		cleanup();
	};
});

destroy();
```

## pitfalls

- forgetting to call destroy() causes memory leaks

## related

- effect.md
- effect-teardown.md
