# `{@html}`

## summary

Injects raw HTML into the component. Content is not compiled as Svelte and does not receive scoped styles.

## rules

- expression must be valid standalone HTML
- content is invisible to Svelte's scoped style system
- use :global modifier to style content rendered via {@html}
- never render unsanitized content — sanitize or escape all input first

## examples

Basic:

```svelte
<article>
	{@html content}
</article>
```

Styling with :global:

```svelte
<style>
	article :global {
		a {
			color: hotpink;
		}
		img {
			width: 100%;
		}
	}
</style>
```

## pitfalls

- invalid standalone HTML will not render correctly:

```svelte
{@html '<div>'}content{@html '</div>'}
```

- scoped styles do not apply to {@html} content — always use :global
- unsanitized content enables XSS attacks — always sanitize before rendering

## related

- render.md
- scoped-styles.md
