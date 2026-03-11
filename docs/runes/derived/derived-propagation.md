# Update Propagation

Svelte uses push-pull reactivity.

Push:
state changes notify dependents.

Pull:
derived values recompute only when read.

Example:

let count = $state(0)
let large = $derived(count > 10)

`large` recalculates only when accessed.

If the derived value remains identical, downstream updates are skipped.
