# `{@const}`

## summary

Defines a local constant inside a block. Useful for computing derived values inline without polluting outer scope.

## rules

- only allowed as an immediate child of a block ({#if}, {#each}, {#snippet}, etc.), a component, or svelte:boundary
- value is not reactive — it is computed once per block render

## examples

```svelte
{#each boxes as box}
	{@const area = box.width * box.height}
	{box.width} * {box.height} = {area}
{/each}
```

## related

- if.md
- each.md
- snippet.md
