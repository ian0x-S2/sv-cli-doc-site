# Context

## summary

Allows parent components to share values with descendants without prop drilling. Set with setContext, retrieve with getContext. Not shared between requests — safe for SSR.

## rules

- setContext must be called during component initialisation
- getContext must be called during component initialisation in a child
- key and value can be any JavaScript value
- context is scoped to the component tree — not global
- use context instead of module-level state when values must be per-request or per-instance
- additional helpers: hasContext, getAllContexts

## examples

Parent:

```svelte
<script>
	import { setContext } from 'svelte';
	setContext('my-context', 'hello from Parent.svelte');
</script>
```

Child:

```svelte
<script>
	import { getContext } from 'svelte';
	const message = getContext('my-context');
</script>

<h1>{message}</h1>
```

## pitfalls

- module-level $state is shared across all SSR requests — use context instead when data is user or request specific

## related

- context-state.md
- context-typed.md
- props.md
- snippet-props.md
