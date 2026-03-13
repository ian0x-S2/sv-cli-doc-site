# $effect.tracking

## summary

Returns true if the current code is running inside a tracking context such as $effect or $derived.

## rules

- returns false outside reactive contexts
- returns true inside $effect or $derived

## examples

```js
console.log($effect.tracking()); // false

$effect(() => {
	console.log($effect.tracking()); // true
});
```

## use-cases

- building reactive utilities that behave differently inside and outside tracking contexts

## related

- effect.md
- effect-dependencies.md
