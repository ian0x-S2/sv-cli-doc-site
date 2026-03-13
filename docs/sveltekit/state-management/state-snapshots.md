# Snapshots

## summary

Snapshots associate ephemeral UI state with a browser history entry. State is restored when the user navigates back, but lost on full reload.

## rules

- use for disposable UI state that should survive back/forward navigation but not reload
- do not use for state that belongs in the URL or a database
- export a snapshot object with capture and restore functions from +page.svelte or +layout.svelte

## examples

```svelte
<script>
	import { page } from '$app/state';

	let expanded = $state(false);

	export const snapshot = {
		capture: () => expanded,
		restore: (value) => (expanded = value)
	};
</script>

<button onclick={() => (expanded = !expanded)}>
	{expanded ? 'collapse' : 'expand'}
</button>
```

## use-cases

- accordion open/closed state
- scroll position within a custom scrollable element
- partially filled form fields during multi-page flows

## related

- state-management.md
- state-url.md
