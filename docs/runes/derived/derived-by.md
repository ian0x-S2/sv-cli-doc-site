# $derived.by

Used for complex derived computations.

Equivalent to `$derived(() => expression)` but allows multi-line logic.

Example:

let numbers = $state([1,2,3])

let total = $derived.by(() => {
 let sum = 0
 for (const n of numbers) {
  sum += n
 }
 return sum
})

Use `$derived.by` when the computation does not fit in a simple expression.
