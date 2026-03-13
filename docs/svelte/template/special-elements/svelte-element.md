# <svelte:element>

## summary

Renders a dynamically determined element type at runtime. Useful when the tag name comes from external data like a CMS.

## rules

- this prop sets the tag name — must be a valid DOM element tag
- nullish this value renders nothing
- only bind:this is supported — built-in bindings do not work
- void elements (br, hr, etc.) cannot have children — throws in development
- use xmlns attribute to explicitly set namespace when Svelte cannot infer it

## examples

```svelte
<script>
	let tag = $state('h1');
</script>

<svelte:element this={tag}>content</svelte:element>
```

With explicit namespace:

```svelte
<svelte:element this={tag} xmlns="http://www.w3.org/2000/svg" />
```

## pitfalls

- #text and svelte:head are not valid values for this
- void elements with children throw a runtime error in development

## related

- svelte-component.md
- bind-this.md
