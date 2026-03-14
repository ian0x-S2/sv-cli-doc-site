# `{#if}`

## summary

Conditionally renders content based on an expression. Supports else if and else branches.

## rules

- wrap any content — elements or text — in an if block
- add additional branches with `{:else if expression}`
- add a fallback with `{:else}`
- blocks do not have to wrap elements, they can wrap inline text too

## examples

Basic:

```svelte
{#if answer === 42}
	<p>what was the question?</p>
{/if}
```

With else if and else:

```svelte
{#if porridge.temperature > 100}
	<p>too hot!</p>
{:else if 80 > porridge.temperature}
	<p>too cold!</p>
{:else}
	<p>just right!</p>
{/if}
```

## related

- each.md
- await.md
