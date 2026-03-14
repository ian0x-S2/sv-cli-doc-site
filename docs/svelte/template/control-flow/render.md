# `{@render}`

## summary

Renders a snippet by calling it with optional arguments. Supports optional chaining for snippets that may be undefined.

## rules

- expression can be an identifier or any JavaScript expression
- arguments are passed directly in the call
- use optional chaining (?.) when the snippet may be undefined
- use `{#if}` with `{:else}` to render fallback content when snippet is absent

## examples

Basic:

```svelte
{#snippet sum(a, b)}
	<p>{a} + {b} = {a + b}</p>
{/snippet}

{@render sum(1, 2)}
{@render sum(3, 4)}
```

Arbitrary expression:

```svelte
{@render (cool ? coolSnippet : lameSnippet)()}
```

Optional with chaining:

```svelte
{@render children?.()}
```

Optional with fallback:

```svelte
{#if children}
	{@render children()}
{:else}
	<p>fallback content</p>
{/if}
```

## related

- snippet.md
- snippet-props.md
- if.md
