# Derived and Deep Reactivity

## summary

$derived does not create reactive proxies. Deep reactivity comes from $state, not $derived.

## rules

- $derived returns the value as-is
- mutating an object returned by $derived affects the original $state proxy
- do not rely on $derived for deep reactivity

## examples

```js
let items = $state([...])
let selected = $derived(items[index])

selected.done = true // updates items because items is a $state proxy
```

## related

- derived.md
- deep-reactivity.md
