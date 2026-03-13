# trailingSlash

## summary

Controls whether SvelteKit redirects, preserves, or ignores trailing slashes in URLs. Defaults to 'never'.

## rules

- 'never' — redirects /about/ to /about (default)
- 'always' — redirects /about to /about/
- 'ignore' — not recommended, causes relative path and SEO issues
- affects prerendering output — 'always' creates about/index.html, 'never' creates about.html
- can be exported from +layout.js, +layout.server.js, and +server.js

## examples

```ts
// src/routes/+layout.js
export const trailingSlash = 'always';
```

## pitfalls

- 'ignore' causes relative path ambiguity and treats /x and /x/ as separate URLs — harmful to SEO

## related

- page-options.md
- page-options-prerender.md
