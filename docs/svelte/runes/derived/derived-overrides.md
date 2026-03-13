# Overriding Derived Values

## summary

Derived values can be temporarily overridden via reassignment, useful for optimistic UI updates.

## rules

- reassignment overrides the derived value temporarily
- if the source updates, the derived value recomputes and the override is lost

## examples

```js
let likes = $derived(post.likes);

likes += 1; // optimistic override
```

## use-cases

- optimistic UI

## related

- derived.md
