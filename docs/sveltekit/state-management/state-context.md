# Using Context for Shared State

## summary

Pass state through the component tree using setContext/getContext instead of shared module-level variables. This is safe during SSR because context is scoped to each request's component tree.

## rules

- attach state to context in layouts, retrieve it in child pages and components
- pass a getter function into setContext to preserve reactivity across boundaries
- do not use module-level $state for server-shared data — use context instead
- if SSR is disabled and will never be needed, module-level state is safe

## examples

Layout setting context:

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
	import { setContext } from 'svelte';
	import type { LayoutProps } from './$types';

	let { data }: LayoutProps = $props();

	setContext('user', () => data.user);
</script>
```

Child page consuming context:

```svelte
<script>
	import { getContext } from 'svelte';

	const user = getContext('user');
</script>

<p>Welcome {user().name}</p>
```

## pitfalls

- passing a value (not a function) into setContext loses reactivity across component boundaries
- updating context state in a child during SSR does not affect already-rendered parent components

## related

- state-management.md
- context.md
- load.md
