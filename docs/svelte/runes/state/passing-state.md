# Passing State to Functions

## summary

JavaScript uses pass-by-value. Passing a `$state` variable into a function passes the current value, not the reactive reference.

## rules

- functions receive the value at call time
- reactivity is lost unless getters are used

## examples

```js
function add(getA, getB) {
	return () => getA() + getB();
}

let a = $state(1);
let b = $state(2);

let total = add(
	() => a,
	() => b
);

total();
```

## related

- state.md
