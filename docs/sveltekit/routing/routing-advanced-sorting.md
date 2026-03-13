# Route Sorting

## summary

When multiple routes match a path, SvelteKit applies priority rules to determine which route handles the request.

## rules

Priority order (highest to lowest):

1. static routes (no parameters)
2. dynamic routes with matchers [param=type]
3. dynamic routes without matchers [param]
4. optional [[param]] and rest [...param] — lowest priority unless final segment

Ties resolved alphabetically.

## examples

For path /foo-abc, priority order:

```
src/routes/foo-abc/+page.svelte          ← wins for /foo-abc
src/routes/foo-[c]/+page.svelte          ← wins for /foo-def
src/routes/[[a=x]]/+page.svelte
src/routes/[b]/+page.svelte
src/routes/[...catchall]/+page.svelte
```

## related

- routing-advanced.md
- routing-advanced-matchers.md
