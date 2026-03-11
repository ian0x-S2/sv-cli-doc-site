# Derived Destructuring

Destructuring a `$derived` result creates reactive variables.

Example:

let { a, b } = $derived(getValues())

Equivalent to:

let values = $derived(getValues())
let a = $derived(values.a)
let b = $derived(values.b)

Each destructured variable remains reactive.
