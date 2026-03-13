# beforeUpdate / afterUpdate (Deprecated)

## summary

Svelte 4 hooks that ran before and after component updates. Deprecated in Svelte 5. Not available in components using runes.

## rules

- shimmed for backwards compatibility in Svelte 5
- not available in runes-mode components
- replace beforeUpdate with $effect.pre
- replace afterUpdate with $effect

## examples

Migration:

```js
// Svelte 4
beforeUpdate(() => { ... })
afterUpdate(() => { ... })

// Svelte 5
$effect.pre(() => { ... })
$effect(() => { ... })
```

## pitfalls

- beforeUpdate fires before every update regardless of what changed — $effect.pre only reacts to dependencies you actually read, making it more precise
- do not use in new runes-mode components

## related

- effect.md
- effect-pre.md
- tick.md
