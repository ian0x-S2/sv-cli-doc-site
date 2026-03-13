# Derived Destructuring

## summary

Destructuring a $derived result creates individual reactive variables.

## rules

- each destructured variable is independently reactive
- equivalent to declaring each as its own $derived

## examples

```js
let { a, b } = $derived(getValues());

// equivalent to:
let values = $derived(getValues());
let a = $derived(values.a);
let b = $derived(values.b);
```

## related

- derived.md
