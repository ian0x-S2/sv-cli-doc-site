# Exporting Snippets

## summary

Snippets declared at the top level of a .svelte file can be exported from a script module block for use in other components. Requires Svelte 5.5.0 or newer.

## rules

- snippet must be at the top level of the file
- export from script module block
- snippet must not reference declarations from a non-module script block

## examples

```svelte
<script module>
	export { add };
</script>

{#snippet add(a, b)}
	{a} + {b} = {a + b}
{/snippet}
```

## pitfalls

- snippets that reference non-module script declarations cannot be exported

## related

- snippet.md
