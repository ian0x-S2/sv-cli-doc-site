# Route Encoding

## summary

Special characters that are invalid in filenames or have meaning in URLs/SvelteKit must be escaped using hexadecimal [x+nn] or Unicode [u+nnnn] sequences.

## rules

- use [x+nn] for filesystem-reserved or URL-special characters
- use [u+nnnn] for Unicode code points
- Unicode can also be used directly in filenames if the filesystem supports it

## examples

Common escapes:

```
[x+3a] = :
[x+2f] = /
[x+23] = #
[x+25] = %
[x+5b] = [
[x+5d] = ]
```

Route for /smileys/:-):

```
src/routes/smileys/[x+3a]-[x+29]/+page.svelte
```

Find hex code in JS:

```js
':'.charCodeAt(0).toString(16); // '3a'
```

.well-known route (leading dot):

```
src/routes/[x+2e]well-known/+page.svelte
```

Unicode emoji (equivalent):

```
src/routes/[u+d83e][u+dd2a]/+page.svelte
src/routes/🤪/+page.svelte
```

## related

- routing-advanced.md
