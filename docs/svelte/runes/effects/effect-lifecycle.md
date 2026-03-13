# Effect Lifecycle

## summary

Effects run after the component mounts, in a microtask after state updates.

## rules

- multiple state changes are batched before effects run
- DOM is updated before effects run
- $effect.pre runs before the DOM is patched

## related

- effect.md
- effect-pre.md
