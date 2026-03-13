# When Not to Use $effect

## summary

Avoid using effects to synchronize state. Prefer $derived for computed values.

## rules

- do not use $effect to set other state variables
- use $derived for values that depend on other reactive state
- use untrack() to read a value without registering it as a dependency

## examples

Bad:

```js
$effect(() => {
	doubled = count * 2;
});
```

Correct:

```js
let doubled = $derived(count * 2);
```

## use-cases

- DOM manipulation
- analytics
- external libraries
- network calls

## related

- effect.md
- effect-dependencies.md
- derived.md
