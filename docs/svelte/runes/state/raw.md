# $state.raw

## summary

Creates non-deep reactive state. The value cannot be mutated directly and must be reassigned to update.

## rules

- objects and arrays are not proxified
- mutations to properties have no effect
- updates require replacing the entire value
- useful for large immutable structures

## examples

```js
let person = $state.raw({
	name: 'Heraclitus',
	age: 49
});

person = {
	name: 'Heraclitus',
	age: 50
};
```

## pitfalls

- Property mutations are ignored.

```js
person.age += 1; // no effect
```

## related

- state.md
