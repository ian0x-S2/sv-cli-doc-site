# onDestroy

## summary

Schedules a callback immediately before the component is unmounted. The only lifecycle hook that runs during SSR.

## rules

- must be called during component initialisation
- runs during SSR unlike onMount
- can be called from an external module

## examples

```svelte
<script>
	import { onDestroy } from 'svelte';

	onDestroy(() => {
		console.log('destroying');
	});
</script>
```

## related

- on-mount.md
- effect-teardown.md
