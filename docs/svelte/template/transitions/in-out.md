# in: and out:

## summary

One-directional variants of transition:. in: and out: transitions play independently and do not reverse when interrupted.

## rules

- in: plays when element enters the DOM
- out: plays when element leaves the DOM
- unlike transition:, they do not reverse mid-transition
- if a block is outroed while in: is playing, in: continues alongside out:
- if out: is aborted, transitions restart from scratch

## examples

```svelte
<script>
	import { fade, fly } from 'svelte/transition';
	let visible = $state(false);
</script>

{#if visible}
	<div in:fly={{ y: 200 }} out:fade>flies in, fades out</div>
{/if}
```

## related

- transition.md
- svelte-transition.md
