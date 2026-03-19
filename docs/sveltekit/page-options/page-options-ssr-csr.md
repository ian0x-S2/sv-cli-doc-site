# ssr and csr

## summary

ssr controls server-side rendering. csr controls client-side hydration and JavaScript delivery. Both default to true.

## rules

- ssr: false renders an empty shell — use only when page uses browser-only globals
- csr: false ships no JavaScript to the client — page must work with HTML and CSS only
- csr: false disables progressive enhancement, HMR, and client-side navigation
- setting ssr: false on root layout turns the entire app into an SPA
- do not set ssr: false if building a statically generated site
- if options are not static boolean/string literals, SvelteKit imports the file on the server — avoid browser-only code at module level

## examples

Disable SSR for a single page:

```ts
// +page.js
export const ssr = false;
```

Disable CSR (no JavaScript shipped):

```ts
// +page.js
export const csr = false;
```

Enable CSR only in development (for HMR):

```ts
import { dev } from "$app/environment";
export const csr = dev;
```

SPA mode (root layout):

```ts
// src/routes/+layout.js
export const ssr = false;
```

## pitfalls

- ssr: false + csr: false = nothing renders
- browser-only code at module level in +page.js will run on the server if options are non-static

## related

- page-options.md
- app-environment.md
