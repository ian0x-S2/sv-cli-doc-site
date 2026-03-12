# fork()

## summary

Runs await expressions ahead of time by forking state changes. Intended for preloading scenarios.

## rules

- fork() runs a callback that mutates state speculatively
- call commit() to apply the fork
- call discard() to throw it away
- primarily intended for frameworks implementing preloading on navigation intent

## examples

```svelte
<script>
	import { fork } from 'svelte';

	let open = $state(false);
	let pending = null;

	function preload() {
		pending ??= fork(() => {
			open = true;
		});
	}

	function discard() {
		pending?.discard();
		pending = null;
	}
</script>

<button
	onfocusin={preload}
	onpointerenter={preload}
	onpointerleave={discard}
	onclick={() => {
		pending?.commit();
		pending = null;
		open = true;
	}}>open menu</button
>
```

## related

- async.md
- async-loading.md
