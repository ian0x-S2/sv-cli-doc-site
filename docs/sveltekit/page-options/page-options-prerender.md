# prerender

## summary

Generates static HTML for a route at build time. Prerendered routes are excluded from the SSR manifest, reducing server size.

## rules

- true — always prerender
- false — never prerender
- 'auto' — prerender but also include in SSR manifest for dynamic fallback
- pages with form actions cannot be prerendered
- accessing url.searchParams during prerendering is forbidden — use onMount instead
- prerenderer crawls <a> links to discover pages — dynamic routes need entries() or config.kit.prerender.entries
- prerender also applies to +server.js files
- two endpoints cannot resolve to the same filesystem path — use file extensions to avoid conflicts

## examples

```ts
// +page.js
export const prerender = true;
```

```ts
// +page.js
export const prerender = "auto";
```

Dynamic route entries:

```ts
// src/routes/blog/[slug]/+page.server.js
import type { EntryGenerator } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = async () => {
  return [{ slug: "hello-world" }, { slug: "another-post" }];
};
```

Checking build context:

```ts
import { building } from "$app/environment";
// building is true during prerender
```

## pitfalls

- pages marked prerender = true that the crawler cannot reach will throw an error at build time
- personalized content should not be prerendered — fetch it in onMount instead

## related

- page-options.md
- routing-page.md
- app-environment.md
