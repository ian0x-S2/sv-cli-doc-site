# Derived Dependencies

## summary

Any reactive value read synchronously inside $derived becomes a dependency and triggers recomputation when it changes.

## rules

- synchronous reads are tracked
- use untrack() to read a value without registering it as a dependency
- derived is marked dirty on dependency change and recalculated when read

## examples

```js
let count = $state(0);
let doubled = $derived(count * 2);
```

## related

- derived.md
- derived-propagation.md
