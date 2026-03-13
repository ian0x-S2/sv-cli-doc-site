# transition:

## summary

Triggers a bidirectional transition when an element enters or leaves the DOM due to a state change. Can be smoothly reversed mid-transition.

## rules

- transition: is bidirectional — use in: or out: for one-directional transitions
- transitions are local by default — only play when their own block is created or destroyed
- add |global modifier to play when any parent block changes
- elements inside a transitioning block stay in the DOM until all transitions complete
- parameters are passed as an object literal

## examples

Basic:

```svelte
<script>
	import { fade } from 'svelte/transition';
	let visible = $state(false);
</script>

{#if visible}
	<div transition:fade>fades in and out</div>
{/if}
```

With parameters:

```svelte
<div transition:fade={{ duration: 2000 }}>fades over two seconds</div>
```

Local vs global:

```svelte
{#if x}
	{#if y}
		<p transition:fade>only when y changes</p>
		<p transition:fade|global>when x or y change</p>
	{/if}
{/if}
```

Transition events:

```svelte
<p
  transition:fly={{ y: 200, duration: 2000 }}
  onintrostart={() => status = 'intro started'}
  onoutroend={() => status = 'outro ended'}
>
```

## related

- transition-custom.md
- transition-events.md
- svelte-transition.md
