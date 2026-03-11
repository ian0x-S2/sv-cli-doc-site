# Derived Dependencies

Any value read synchronously inside `$derived` becomes a dependency.

Example:

let count = $state(0)
let doubled = $derived(count * 2)

`count` is a dependency.

When `count` changes:
- derived is marked dirty
- recalculated when read

To ignore a dependency use `untrack`.
