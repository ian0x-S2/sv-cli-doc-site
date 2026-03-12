# $effect.pre

## summary
Runs before DOM updates. Use when you need to read or measure the DOM before changes are applied.

## rules
- tracks dependencies like $effect
- runs before the DOM is patched, not after
- replaces beforeUpdate from Svelte 4

## examples
```js
$effect.pre(() => {
  const wasAtBottom =
    container.scrollHeight - container.scrollTop === container.clientHeight

  if (wasAtBottom) {
    tick().then(() => {
      container.scrollTop = container.scrollHeight
    })
  }
})
```

## pitfalls
- do not use for post-update actions, use $effect instead

## related
- effect.md
- effect-lifecycle.md
