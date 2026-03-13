# +error.svelte

## summary

Renders when an error occurs during load in the same route directory. SvelteKit walks up the tree to find the nearest error boundary.

## rules

- SvelteKit walks up the route tree to find the nearest +error.svelte
- if none found, renders the default error page
- customize the static fallback with src/error.html
- +error.svelte is NOT used for errors inside handle hooks or +server.js handlers
- if error occurs in a layout load, the boundary is the +error.svelte above that layout

## examples

```svelte
<!-- src/routes/blog/[slug]/+error.svelte -->
<script>
	import { page } from '$app/state';
</script>

<h1>{page.status}: {page.error.message}</h1>
```

## related

- routing.md
- routing-layout.md
- routing-server.md
