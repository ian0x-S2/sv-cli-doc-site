# $derived.by

## summary

Used for complex derived computations that do not fit in a single expression.

## rules

- equivalent to $derived(() => expression)
- allows multi-line logic
- must return a value

## examples

```js
let numbers = $state([1, 2, 3]);

let total = $derived.by(() => {
	let sum = 0;
	for (const n of numbers) {
		sum += n;
	}
	return sum;
});
```

## related

- derived.md
