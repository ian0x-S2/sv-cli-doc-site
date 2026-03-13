# animate:

## summary

Triggers when the contents of a keyed each block are reordered. Runs on elements whose index changes — not on elements being added or removed.

## rules

- only triggers on reorder, not on add or remove
- directive must be on an immediate child of a keyed each block
- parameters are passed as an object literal
- supports built-in and custom animation functions

## examples

Basic:

```svelte
{#each list as item, index (item)}
	<li animate:flip>{item}</li>
{/each}
```

With parameters:

```svelte
{#each list as item, index (item)}
	<li animate:flip={{ delay: 500 }}>{item}</li>
{/each}
```

## related

- animate-custom.md
- each.md
- svelte-animate.md
