# Advanced Layouts

## summary

Route groups (group) share layouts without affecting URLs. +page@segment and +layout@segment break out of the default layout hierarchy.

## rules

- (group) directories do not affect URL pathnames
- use groups to apply different layouts to different sections of the app
- +page@.svelte resets to root layout
- +page@segment.svelte inherits from the named segment's layout
- +layout@.svelte resets hierarchy for all child routes
- routes outside all groups do not inherit group layouts
- alternatives to groups: reusable load functions and Svelte component composition

## examples

Route groups:

```
src/routes/
  (app)/
    dashboard/
    item/
    +layout.svelte    ← applies to dashboard and item only
  (marketing)/
    about/
    +layout.svelte    ← applies to about only
  admin/              ← no group, does not inherit either layout
  +layout.svelte      ← root layout
```

Breaking out of layout:

```
src/routes/(app)/item/[id]/embed/+page@(app).svelte
```

Inherits from (app)/+layout.svelte, skipping item and [id] layouts.

Layout breaking out:

```
src/routes/(app)/item/+layout@.svelte
```

Skips (app)/+layout.svelte, inherits directly from root.

Reusable layout without groups:

```svelte
<!-- +layout@.svelte -->
<script lang="ts">
	import ReusableLayout from '$lib/ReusableLayout.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<ReusableLayout {data}>
	{@render children()}
</ReusableLayout>
```

## pitfalls

- deeply nested groups can become hard to reason about — prefer composition for simple cases

## related

- routing-advanced.md
- routing-layout.md
