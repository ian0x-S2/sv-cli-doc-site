# $derived

Creates reactive values computed from state.

Example:

let count = $state(0)
let doubled = $derived(count * 2)

When `count` changes, `doubled` updates automatically.

Derived expressions must be pure and free of side effects.

Invalid:

$derived(count++)
$derived(doSomething())

Use `$derived` for values that depend on other reactive state.
