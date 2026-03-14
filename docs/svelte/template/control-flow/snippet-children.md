# Snippet Children

## summary

The children snippet is the implicit content passed to a component via its inner content. It is the default snippet when no explicit snippet is declared inside component tags.

## rules

- any content inside component tags becomes the children snippet
- children is accessed via destructuring from `$props()`
- children can be optional — check before rendering
- render children with `{@render children()}`

## examples

Basic children:

```svelte
<!-- Button.svelte -->
<script>
	let { children } = $props();
</script>

<button>{@render children()}</button>
```

Usage:

```svelte
<Button>Click me</Button>
```

Optional children with fallback:

```svelte
<script>
	let { children } = $props();
</script>

{#if children}
	{@render children()}
{:else}
	<span>default content</span>
{/if}
```

## related

- snippet.md
- snippet-props.md
- render.md
