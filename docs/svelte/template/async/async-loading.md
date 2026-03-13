# Indicating Loading States

## summary

Use svelte:boundary with a pending snippet for initial load UI. Use $effect.pending() for subsequent async updates. Use settled() to wait for all updates to complete.

## rules

- pending snippet inside svelte:boundary shows during first resolution only
- subsequent updates are globally coordinated and do not re-show the pending snippet
- use $effect.pending() to detect ongoing async work after first render
- use tick() before state changes that need to appear in UI immediately
- use settled() to wait until all async updates from a state change have applied

## examples

Boundary with pending:

```svelte
<svelte:boundary>
	{#snippet pending()}
		<p>loading...</p>
	{/snippet}
	<AsyncContent />
</svelte:boundary>
```

Using settled():

```js
import { tick, settled } from 'svelte';

async function onclick() {
	updating = true;
	await tick();

	color = 'octarine';
	answer = 42;

	await settled();
	updating = false;
}
```

## related

- async.md
- effect-pending.md
- svelte-boundary.md
