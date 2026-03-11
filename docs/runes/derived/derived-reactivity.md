# Derived and Deep Reactivity

`$derived` does not create reactive proxies.

It returns the value as-is.

Example:

let items = $state([...])
let selected = $derived(items[index])

Mutating `selected` updates `items` because `items` is deeply reactive.

Deep reactivity comes from `$state`, not `$derived`.
