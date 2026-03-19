# $app/environment

## summary

Provides runtime flags that tell you where and how the app is executing. Use it to branch between browser-only behavior, build-time behavior, development-only behavior, and the configured app version.

## rules

- browser is true only in the browser runtime — it is false during SSR, prerendering, and other server-side execution
- building is true while SvelteKit analyzes the app during build and prerendering
- dev reflects whether the dev server is running — do not treat it as a replacement for NODE_ENV or MODE
- version is the value of config.kit.version.name and can be exposed safely to the client
- import from $app/environment when code needs runtime context, not from process.env
- use browser to guard access to window, document, localStorage, and other browser-only APIs
- building is mainly useful for build-time branching — avoid using it for request-specific logic

## exports

```ts
import { browser, building, dev, version } from "$app/environment";
```

```ts
const browser: boolean;
const building: boolean;
const dev: boolean;
const version: string;
```

## examples

Run browser-only code safely:

```ts
import { browser } from "$app/environment";

if (browser) {
  localStorage.setItem("theme", "dark");
}
```

Enable a page option only in development:

```ts
import { dev } from "$app/environment";

export const csr = dev;
```

Detect build or prerender analysis:

```ts
import { building } from "$app/environment";

if (building) {
  console.log("Running during build or prerender");
}
```

Expose the configured app version:

```svelte
<script lang="ts">
	import { version } from '$app/environment';
</script>

<footer>Version {version}</footer>
```

## pitfalls

- browser only tells you whether code is running in the browser right now — importing a module can still happen on the server, so keep browser-only globals out of module scope unless guarded carefully
- dev may be false in preview or custom environments even if the app is not production-like in every way
- building becomes true during prerendering, so do not assume it means a one-time compile step only
- version is static config, not a git commit or deployment identifier unless you wire it that way in SvelteKit config

## related

- page-options-ssr-csr.md
- page-options-prerender.md
