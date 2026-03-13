# Effect Teardown

## summary

Effects can return a cleanup function that runs before the effect reruns or when the component is destroyed.

## rules

- return a function from $effect to register cleanup
- cleanup runs before every rerun
- cleanup runs when the component is destroyed

## examples

```js
$effect(() => {
	const id = setInterval(() => {
		count++;
	}, 1000);

	return () => {
		clearInterval(id);
	};
});
```

## related

- effect.md
- effect-lifecycle.md
