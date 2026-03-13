# Passing Snippets as Props

## summary

Snippets are values and can be passed to components as explicit props or implicitly by declaring them inside component tags.

## rules

- snippets declared outside a component are passed as explicit props
- snippets declared directly inside component tags become implicit props
- content inside component tags that is not a snippet becomes the implicit children snippet
- avoid naming a prop children if the component also has inner content

## examples

Explicit props:

```svelte
{#snippet row(d)}
	<td>{d.name}</td>
	<td>{d.qty}</td>
{/snippet}

<Table data={fruits} {row} />
```

Implicit props (declared inside component tags):

```svelte
<Table data={fruits}>
	{#snippet row(d)}
		<td>{d.name}</td>
		<td>{d.qty}</td>
	{/snippet}
</Table>
```

Implicit children snippet:

```svelte
<!-- Button.svelte -->
<script>
	let { children } = $props();
</script>

<!-- App.svelte -->
<Button>click me</Button>
<button>{@render children()}</button>
```

Optional snippet:

```svelte
{@render children?.()}
```

Or with fallback:

```svelte
{#if children}
	{@render children()}
{:else}
	fallback content
{/if}
```

## pitfalls

- do not name a prop children if the component also receives inner content

## related

- snippet.md
- snippet-types.md
- render.md
