# <svelte:head>

## summary

Inserts elements into document.head. During SSR, head content is exposed separately from body content.

## rules

- must appear at the top level of the component — not inside blocks or elements
- use for meta tags, title, and other head elements

## examples

```svelte
<svelte:head>
	<title>Hello world!</title>
	<meta name="description" content="This is where the description goes for SEO" />
</svelte:head>
```

## related

- svelte-window.md
- render.md
