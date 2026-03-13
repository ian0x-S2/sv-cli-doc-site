# onMount

## summary

Schedules a callback after the component mounts to the DOM. Does not run during SSR. Return a function for cleanup on unmount.

## rules

- must be called during component initialisation
- can be called from an external module
- does not run during SSR
- return a synchronous function to register cleanup on unmount
- async functions cannot return a cleanup function — handle cleanup manually

## examples

Basic:

```svelte
<script>
	import { onMount } from 'svelte';

	onMount(() => {
		console.log('mounted');
	});
</script>
```

With cleanup:

```svelte
<script>
	import { onMount } from 'svelte';

	onMount(() => {
		const interval = setInterval(() => console.log('beep'), 1000);
		return () => clearInterval(interval);
	});
</script>
```

## pitfalls

- async onMount callbacks cannot return a cleanup function — Promise return value is ignored

## related

- on-destroy.md
- effect.md
- effect-teardown.md
