# {#snippet}

## summary
Defines a reusable chunk of markup inside a component. Snippets reduce duplication and can be passed to components as props, replacing slots from Svelte 4.

## rules
- snippets can have any number of parameters with optional default values
- parameters support destructuring but not rest parameters
- snippets are scoped — only visible to siblings and children in the same lexical scope
- snippets can reference values from outside themselves (script, each blocks)
- snippets can reference themselves and each other (recursion is allowed)
- slots are deprecated in Svelte 5 — use snippets instead

## examples
Basic:
```svelte
{#snippet figure(image)}
  <figure>
    <img src={image.src} alt={image.caption} />
    <figcaption>{image.caption}</figcaption>
  </figure>
{/snippet}

{@render figure(image)}
```

Recursive:
```svelte
{#snippet countdown(n)}
  {#if n > 0}
    <span>{n}...</span>
    {@render countdown(n - 1)}
  {:else}
    <span>🚀</span>
  {/if}
{/snippet}

{@render countdown(10)}
```

## related
- render.md
- snippet-props.md
- snippet-children.md
- snippet-types.md
- snippet-exports.md
