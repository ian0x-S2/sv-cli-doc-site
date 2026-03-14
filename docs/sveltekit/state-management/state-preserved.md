# Component State is Preserved on Navigation

## summary

SvelteKit reuses layout and page components during navigation instead of destroying and recreating them. State derived from props must use $derived, not plain variables, to stay in sync.

## rules

- components are not destroyed on navigation — onMount and onDestroy do not rerun
- plain variables computed from props become stale after navigation
- use $derived for values that depend on props
- use afterNavigate / beforeNavigate for logic that must rerun on navigation
- use `{#key page.url.pathname}` to force a component to fully remount on navigation

## examples

Buggy — stale on navigation:

```svelte
<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	// does NOT update when navigating to a new post
	const wordCount = data.content.split(' ').length;
</script>
```

Correct — reactive:

```svelte
<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	let wordCount = $derived(data.content.split(' ').length);
	let readingTime = $derived(wordCount / 250);
</script>
```

Force remount on navigation:

```svelte
<script>
	import { page } from '$app/state';
</script>

{#key page.url.pathname}
	<BlogPost title={data.title} content={data.content} />
{/key}
```

## related

- state-management.md
- derived.md
