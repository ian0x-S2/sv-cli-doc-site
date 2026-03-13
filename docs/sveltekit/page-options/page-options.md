# Page Options

## summary

Control rendering behavior per page or layout by exporting options from +page.js, +page.server.js, +layout.js, or +layout.server.js. Child layouts and pages override parent values.

## rules

- options can be set at any level — root layout sets app-wide defaults
- child layouts and pages override parent values
- prerender, ssr, csr, trailingSlash, and config are all valid exports
- if both ssr and csr are false, nothing renders

## examples

```ts
// +page.js or +layout.js
export const prerender = true;
export const ssr = false;
export const csr = false;
export const trailingSlash = 'always';
```

## related

- page-options-prerender.md
- page-options-ssr-csr.md
- page-options-trailing-slash.md
- page-options-config.md
