# $effect.pending

## summary

Returns the number of pending promises inside the current async boundary.

## rules

- used inside $derived or template expressions
- not called as a standalone side effect

## examples

```js
let pending = $derived($effect.pending());
```

```svelte
{#if pending > 0}
	loading...
{/if}
```

## use-cases

- async UI feedback
- loading states with await expressions

## related

- effect.md
