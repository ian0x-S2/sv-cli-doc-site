# $derived

## summary

Creates a reactive value computed from state. Automatically updates when dependencies change.

## rules

- expressions must be pure and free of side effects
- dependencies are tracked synchronously
- do not mutate state inside $derived

## examples

```js
let count = $state(0);
let doubled = $derived(count * 2);
```

## pitfalls

Invalid — side effects inside $derived:

```js
$derived(count++);
$derived(doSomething());
```

## related

- derived-by.md
- derived-dependencies.md
- derived-destructuring.md
